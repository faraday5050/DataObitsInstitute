from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import *

admin.site.register(User, UserAdmin)
admin.site.register(Course)
admin.site.register(Module)

@admin.register(Lesson)
class LessonAdmin(admin.ModelAdmin):
    list_display = ('title', 'module', 'order')
    list_editable = ('order',)
    list_filter = ('module',)
    ordering = ('module', 'order', 'id')

admin.site.register(Enrollment)
admin.site.register(Message)
