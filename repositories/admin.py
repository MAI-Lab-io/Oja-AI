from django.contrib import admin

from .models import DiscussionPost


@admin.register(DiscussionPost)
class DiscussionPostAdmin(admin.ModelAdmin):
    list_display = ('repository', 'author', 'created_at')
    list_filter = ('repository__kind', 'created_at')
    search_fields = ('content', 'author__username', 'repository__owner__username', 'repository__slug')
    readonly_fields = ('created_at', 'updated_at')
    ordering = ('-created_at',)
