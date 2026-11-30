import uuid
from django.conf import settings
from django.db import models
from django.db.models.functions import Lower


class Repository(models.Model):
    class Kind(models.TextChoices):
        MODEL = 'model', 'Model'
        DATASET = 'dataset', 'Dataset'

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    owner = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.PROTECT, related_name='repositories')
    kind = models.CharField(max_length=7, choices=Kind.choices)
    name = models.CharField(max_length=150)
    slug = models.SlugField(max_length=100)
    description = models.TextField(max_length=5000, blank=True)
    download_count = models.PositiveBigIntegerField(default=0, editable=False)
    download_request_count = models.PositiveBigIntegerField(default=0, editable=False)
    visibility = models.CharField(max_length=7, choices=[('private', 'Private'), ('public', 'Public')], default='private')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        constraints = [models.UniqueConstraint('owner', Lower('slug'), name='repo_owner_slug_ci_unique')]
        indexes = [models.Index(fields=['owner', '-created_at']), models.Index(fields=['kind', 'visibility'])]


class DiscussionPost(models.Model):
    repository = models.ForeignKey(Repository, on_delete=models.CASCADE, related_name='discussion_posts')
    author = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.PROTECT, related_name='repository_discussion_posts')
    parent = models.ForeignKey('self', null=True, blank=True, on_delete=models.CASCADE, related_name='replies')
    content = models.TextField(max_length=5000)
    is_removed = models.BooleanField(default=False)
    removed_at = models.DateTimeField(null=True, blank=True)
    removed_by = models.ForeignKey(settings.AUTH_USER_MODEL, null=True, blank=True, on_delete=models.SET_NULL, related_name='moderated_discussion_posts')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at', '-id']
        indexes = [models.Index(fields=['repository', '-created_at']), models.Index(fields=['parent', 'created_at'])]
