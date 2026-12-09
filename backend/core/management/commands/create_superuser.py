import os
from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
from django.db import transaction

class Command(BaseCommand):
    help = 'Create or upgrade the Superuser/Owner from environment variables'

    def handle(self, *args, **kwargs):
        User = get_user_model()
        
        username = os.environ.get('DJANGO_SUPERUSER_USERNAME', 'faraday')
        email = os.environ.get('DJANGO_SUPERUSER_EMAIL', 'owner@dataobitsinstitute.com')
        password = os.environ.get('DJANGO_SUPERUSER_PASSWORD')

        if not password:
            self.stdout.write(self.style.ERROR('DJANGO_SUPERUSER_PASSWORD is not set. Skipping.'))
            return

        # The exact permissions list used in AdminManagement.tsx
        OWNER_PERMISSIONS = [
            "manage.admins",
            "courses.manage",
            "submissions.grade",
            "students.view",
            "sessions.manage",
            "messages.manage",
        ]

        with transaction.atomic():
            user = User.objects.filter(username=username).first()
            
            if user:
                self.stdout.write(self.style.WARNING(f'User "{username}" already exists. Upgrading to Owner...'))
                user.role = 'owner'
                user.is_superuser = True
                user.is_staff = True
                user.is_verified = True
                user.is_active = True
                user.permissions = OWNER_PERMISSIONS
                if password:
                    user.set_password(password)
                user.save()
                self.stdout.write(self.style.SUCCESS(f'Superuser "{username}" successfully upgraded to Owner.'))
            else:
                self.stdout.write(self.style.NOTICE(f'Creating Superuser "{username}"...'))
                user = User.objects.create_superuser(username=username, email=email, password=password)
                user.role = 'owner'
                user.is_verified = True
                user.is_active = True
                user.permissions = OWNER_PERMISSIONS
                user.save()
                self.stdout.write(self.style.SUCCESS(f'Superuser/Owner "{username}" created successfully.'))
