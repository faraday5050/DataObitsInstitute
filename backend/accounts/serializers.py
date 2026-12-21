from rest_framework import serializers
from core.models import User
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from django.contrib.auth import authenticate

class MyTokenObtainPairSerializer(TokenObtainPairSerializer):
    # We change the username field to email in the serializer
    username_field = 'email'

    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)
        
        # Add custom claims to the token payload
        token['role'] = user.role
        token['is_staff'] = user.is_staff
        token['username'] = user.username
        token['permissions'] = user.permissions 
        token['user_id'] = user.id 
        return token

    def validate(self, attrs):
        # attrs['email'] and attrs['password'] come from the frontend
        email = attrs.get('email')
        password = attrs.get('password')

        if email and password:
            # Find the user by email
            user = User.objects.filter(email=email).first()
            
            if user:
                # Authenticate using the actual username we just found
                user = authenticate(username=user.username, password=password)
                
                if user:
                    if not user.is_active:
                        raise serializers.ValidationError('User account is disabled.')
                else:
                    raise serializers.ValidationError('Unable to log in with provided credentials.')
            else:
                raise serializers.ValidationError('Unable to log in with provided credentials.')
        else:
            raise serializers.ValidationError('Must include "email" and "password".')

        # Return the tokens
        refresh = self.get_token(user)
        data = {}
        data['refresh'] = str(refresh)
        data['access'] = str(refresh.access_token)
        return data
    
class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ('username', 'email', 'password', 'full_name')

    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data['email'],
            password=validated_data['password'],
            full_name=validated_data.get('full_name', ''),
            role=User.Roles.STUDENT
        )
        return user


class ProfileUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['full_name', 'bio', 'phone', 'location', 'avatar', 'avatar_preset']
        extra_kwargs = {
            'avatar': {'required': False},
            'avatar_preset': {'required': False},
        }


class PasswordChangeSerializer(serializers.Serializer):
    current_password = serializers.CharField(write_only=True)
    new_password = serializers.CharField(write_only=True, min_length=8)

    def validate_current_password(self, value):
        user = self.context['request'].user
        if not user.check_password(value):
            raise serializers.ValidationError("Current password is incorrect.")
        return value


class PasswordResetRequestSerializer(serializers.Serializer):
    email = serializers.EmailField()


class PasswordResetConfirmSerializer(serializers.Serializer):
    token = serializers.CharField()
    new_password = serializers.CharField(min_length=8)


class CreateAdminSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)
    permissions = serializers.ListField(child=serializers.CharField(), required=False)
    
    class Meta:
        model = User
        fields = ['username', 'email', 'password', 'full_name', 'admin_title', 'role', 'permissions', 'is_active', 'is_verified']

    def create(self, validated_data):
        permissions_data = validated_data.pop('permissions', [])
        
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data['email'],
            password=validated_data['password'],
            full_name=validated_data.get('full_name', ''),
            admin_title=validated_data.get('admin_title', ''),
            role=validated_data.get('role', 'instructor'),
            permissions=permissions_data,
            is_active=True,
            is_verified=True,
        )
        return user
