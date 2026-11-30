from allauth.account.models import EmailAddress
from django.http import JsonResponse
from django.middleware.csrf import get_token
from django.views.decorators.csrf import ensure_csrf_cookie
from django.views.decorators.http import require_GET
from django.views.decorators.http import require_POST
from django.views.decorators.cache import never_cache
from allauth.account.stages import EmailVerificationStage, LoginStageController
from allauth.account.internal.flows.email_verification import send_verification_email_to_address
from allauth.core import ratelimit
from django.conf import settings
from django.utils import timezone
from rest_framework.decorators import api_view, permission_classes
from rest_framework import serializers, status
from rest_framework.permissions import AllowAny, IsAdminUser
from rest_framework.response import Response
from rest_framework.throttling import AnonRateThrottle, UserRateThrottle
from rest_framework.views import APIView
from .models import OutgoingEmail
from .permissions import IsVerifiedContributor


def csrf_failure(request, reason=''):
    return JsonResponse({'detail': 'CSRF verification failed. Refresh the page and try again.'}, status=403)


@require_GET
@never_cache
@ensure_csrf_cookie
def csrf(request):
    return JsonResponse({'csrfToken': get_token(request)})


@require_POST
def resend_verification(request):
    limited = ratelimit.consume_or_429(request, action='resend_verification')
    if limited:
        return JsonResponse({'detail': 'Too many requests. Please try again later.'}, status=429)
    # Scope resends to the account already proven by this signup/login session.
    stage = LoginStageController.enter(request, EmailVerificationStage.key)
    if not stage or not stage.login.user:
        return JsonResponse({'detail': 'Sign in again to request a verification email.'}, status=409)
    address = EmailAddress.objects.filter(
        user=stage.login.user, email__iexact=stage.login.email or stage.login.user.email, verified=False,
    ).first()
    if address:
        sent = send_verification_email_to_address(request, address)
        if not sent:
            return JsonResponse({'detail': 'A verification email was recently requested. Please wait a few minutes.'}, status=429)
    return JsonResponse({'detail': 'Verification instructions requested.'})


@api_view(['GET'])
def me(request):
    user = request.user
    return Response({'user': {
        'id': str(user.pk), 'email': user.email, 'username': user.username,
        'name': user.get_full_name() or user.username, 'is_staff': user.is_staff,
        'email_verified': EmailAddress.objects.filter(user=user, email__iexact=user.email, verified=True).exists(),
    }})


@api_view(['GET'])
@permission_classes([IsVerifiedContributor])
def contribution_access(request):
    return Response({'can_contribute': True})


@api_view(['GET'])
@permission_classes([IsAdminUser])
def admin_access(request):
    return Response({'isAdmin': True})


class ContactMessageSerializer(serializers.Serializer):
    name = serializers.CharField(max_length=120, trim_whitespace=True)
    email = serializers.EmailField(max_length=254)
    topic = serializers.ChoiceField(choices=[
        'Platform question', 'Upload or contribution support', 'Research or partnership',
        'Report a problem', 'Other',
    ])
    message = serializers.CharField(min_length=10, max_length=5000, trim_whitespace=True)
    website = serializers.CharField(max_length=200, required=False, allow_blank=True, write_only=True)


class ContactAnonThrottle(AnonRateThrottle):
    scope = 'contact_anon'


class ContactUserThrottle(UserRateThrottle):
    scope = 'contact_user'


class ContactMessageView(APIView):
    permission_classes = [AllowAny]
    throttle_classes = [ContactAnonThrottle, ContactUserThrottle]

    def post(self, request):
        serializer = ContactMessageSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        data = serializer.validated_data

        # Honeypot: quietly accept bot submissions without sending or storing email.
        if data.get('website'):
            return Response({'detail': 'Message received.'}, status=status.HTTP_202_ACCEPTED)
        if not settings.CONTACT_EMAIL:
            return Response(
                {'detail': 'The contact form is not configured. Please try again later.'},
                status=status.HTTP_503_SERVICE_UNAVAILABLE,
            )

        body = (
            f"Name: {data['name']}\n"
            f"Email: {data['email']}\n"
            f"Topic: {data['topic']}\n\n"
            f"{data['message']}"
        )
        OutgoingEmail.objects.create(
            subject=f"[{settings.PLATFORM_NAME}] {data['topic']}",
            body=body,
            sender=settings.DEFAULT_FROM_EMAIL,
            recipients=[settings.CONTACT_EMAIL],
            reply_to=[data['email']],
            available_at=timezone.now(),
        )
        return Response({'detail': 'Message received.'}, status=status.HTTP_202_ACCEPTED)


contact_message = ContactMessageView.as_view()
