from rest_framework import serializers
from core.models import User



from rest_framework_simplejwt.serializers import TokenObtainPairSerializer

class MyTokenObtainPairSerializer(TokenObtainPairSerializer):
    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)
        
        # Add custom claims to the token payload
        token['role'] = user.role
        token['is_staff'] = user.is_staff
        token['username'] = user.username
        token['permissions'] = user.permissions 
        token['user_id'] = user.id # <-- ADD THIS LINE
        return token
    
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

from core.models import User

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
            is_active=True, # Explicitly ensure they can log in
            is_verified=True, # Skip email verification for admins created by owner
        )
        return user 