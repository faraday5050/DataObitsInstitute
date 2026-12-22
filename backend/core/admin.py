from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import *

admin.site.register(User, UserAdmin)

@admin.register(Course)
class CourseAdmin(admin.ModelAdmin):
    list_display = ('title', 'slug', 'price', 'is_published', 'coming_soon', 'order')
    list_editable = ('is_published', 'coming_soon', 'order')
    list_filter = ('is_published', 'coming_soon')
    search_fields = ('title', 'slug')
    prepopulated_fields = {'slug': ('title',)}
admin.site.register(Module)

@admin.register(Lesson)
class LessonAdmin(admin.ModelAdmin):
    list_display = ('title', 'module', 'order')
    list_editable = ('order',)
    list_filter = ('module',)
    ordering = ('module', 'order', 'id')

admin.site.register(Enrollment)
admin.site.register(Message)
