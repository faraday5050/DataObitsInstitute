"""
Django settings for Data Obits Institute.
"""
from pathlib import Path
from datetime import timedelta
import os
import dj_database_url
from dotenv import load_dotenv
import cloudinary
import cloudinary.uploader
import cloudinary.api

BASE_DIR = Path(__file__).resolve().parent.parent

# Load environment variables from .env file (for local development)
load_dotenv(BASE_DIR.parent / ".env")

# ==========================================
# 1. SECURITY & CORE SETTINGS
# ==========================================
SECRET_KEY = os.getenv("SECRET_KEY", "dev-only-change-me")

# Defaults to False for production safety. 
# Make sure DEBUG=True is in your local .env file.
DEBUG = os.getenv("DEBUG", "False").lower() == "true"

# Allow localhost, ngrok, and the Northflank domain
ALLOWED_HOSTS = [os.environ.get('RENDER_EXTERNAL_HOSTNAME', 'localhost'), '127.0.0.1']

# Add domains from environment variables (for production)
if os.getenv("BACKEND_DOMAIN"):
    ALLOWED_HOSTS.append(os.getenv("BACKEND_DOMAIN"))

# ==========================================
# 2. APPLICATIONS & MIDDLEWARE
# ==========================================
INSTALLED_APPS = [
    "django.contrib.admin",
    "django.contrib.auth",
    "django.contrib.contenttypes",
    "django.contrib.sessions",
    "django.contrib.messages",
    
    # Cloudinary apps (order matters)
    "cloudinary",
    "django.contrib.staticfiles",  # Must be here
    "cloudinary_storage",
    
    # Third-party
    "rest_framework",
    "rest_framework_simplejwt",
    "corsheaders",
    "drf_spectacular",
    "axes",
    
    # Local
    "core",
    "accounts",
]
MIDDLEWARE = [
    "corsheaders.middleware.CorsMiddleware",
    "django.middleware.security.SecurityMiddleware",
    "whitenoise.middleware.WhiteNoiseMiddleware",  # <-- ADDED FOR STATIC FILES IN PRODUCTION
    "django.contrib.sessions.middleware.SessionMiddleware",
    "django.middleware.common.CommonMiddleware",
    "django.middleware.csrf.CsrfViewMiddleware",
    "django.contrib.auth.middleware.AuthenticationMiddleware",
    "axes.middleware.AxesMiddleware", 
    "django.contrib.messages.middleware.MessageMiddleware",
    "django.middleware.clickjacking.XFrameOptionsMiddleware",
]

ROOT_URLCONF = "config.urls"

TEMPLATES = [
    {
        "BACKEND": "django.template.backends.django.DjangoTemplates",
        "DIRS": [BASE_DIR / "templates"],
        "APP_DIRS": True,
        "OPTIONS": {
            "context_processors": [
                "django.template.context_processors.request",
                "django.contrib.auth.context_processors.auth",
                "django.contrib.messages.context_processors.messages",
            ],
        },
    },
]

WSGI_APPLICATION = "config.wsgi.application"

# ==========================================
# 3. DATABASE
# ==========================================
DATABASES = {
    'default': dj_database_url.config(
        default=os.environ.get('DATABASE_URL', 'sqlite:///db.sqlite3'),
        conn_max_age=600
    )
}

# ==========================================
# 4. AUTHENTICATION & PASSWORDS
# ==========================================
AUTH_USER_MODEL = "core.User"

AUTHENTICATION_BACKENDS = [
    "axes.backends.AxesStandaloneBackend",
    "accounts.backends.EmailBackend",
]

AUTH_PASSWORD_VALIDATORS = [
    {"NAME": "django.contrib.auth.password_validation.UserAttributeSimilarityValidator"},
    {"NAME": "django.contrib.auth.password_validation.MinimumLengthValidator"},
    {"NAME": "django.contrib.auth.password_validation.CommonPasswordValidator"},
    {"NAME": "django.contrib.auth.password_validation.NumericPasswordValidator"},
]

# ==========================================
# 5. INTERNATIONALIZATION
# ==========================================
LANGUAGE_CODE = "en-us"
TIME_ZONE = "Africa/Lagos"
USE_I18N = True
USE_TZ = True

# ==========================================
# 6. STATIC & MEDIA FILES
# ==========================================
STATIC_URL = "/static/"
STATIC_ROOT = BASE_DIR / "staticfiles"
MEDIA_URL = "/media/"
MEDIA_ROOT = BASE_DIR / "media"

# WhiteNoise configuration for serving static files in production
STATICFILES_STORAGE = "whitenoise.storage.CompressedManifestStaticFilesStorage"

DEFAULT_AUTO_FIELD = "django.db.models.BigAutoField"

# ==========================================
# 7. DJANGO REST FRAMEWORK (DRF)
# ==========================================
REST_FRAMEWORK = {
    "DEFAULT_AUTHENTICATION_CLASSES": (
        "rest_framework_simplejwt.authentication.JWTAuthentication",
    ),
    "DEFAULT_PERMISSION_CLASSES": (
        "rest_framework.permissions.IsAuthenticated",
    ),
    "DEFAULT_SCHEMA_CLASS": "drf_spectacular.openapi.AutoSchema",
    "DEFAULT_PAGINATION_CLASS": "rest_framework.pagination.PageNumberPagination",
    "PAGE_SIZE": 25,

     # NEW — throttling
    "DEFAULT_THROTTLE_CLASSES": (
        "rest_framework.throttling.AnonRateThrottle",
        "rest_framework.throttling.UserRateThrottle",
    ),
    "DEFAULT_THROTTLE_RATES": {
        "anon": "60/min",
        "user": "180/min",
        "login": "10/min",
        "register": "5/min",
        "password_reset": "5/min",
    },
}

SIMPLE_JWT = {
    "ACCESS_TOKEN_LIFETIME": timedelta(minutes=60),
    "REFRESH_TOKEN_LIFETIME": timedelta(days=14),
    "ROTATE_REFRESH_TOKENS": True,
    "BLACKLIST_AFTER_ROTATION": False,
    "AUTH_HEADER_TYPES": ("Bearer",),
}

# ==========================================
# 8. CORS & CSRF (Frontend to Backend)
# ==========================================
CORS_ALLOW_CREDENTIALS = True

# Allow local dev + your production frontend URL (Cloudflare Pages)
CORS_ALLOWED_ORIGINS = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://192.168.202.104:5173",
    "https://dataobitsinstitute.doi-app.workers.dev", # <-- Your live frontend
]

if os.getenv("FRONTEND_URL"):
    CORS_ALLOWED_ORIGINS.append(os.getenv("FRONTEND_URL"))

CORS_ALLOW_HEADERS = [
    "accept", "accept-encoding", "authorization", "content-type",
    "dnt", "origin", "user-agent", "x-csrftoken", "x-requested-with",
]
CORS_ALLOW_METHODS = ["DELETE", "GET", "OPTIONS", "PATCH", "POST", "PUT"]

CSRF_TRUSTED_ORIGINS = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "https://*.ngrok-free.app", 
    "https://*.ngrok.io",
    "http://192.168.202.104:5173",
    "https://dataobitsinstitute.doi-app.workers.dev", # <-- Your live frontend
]

if os.getenv("FRONTEND_URL"):
    CSRF_TRUSTED_ORIGINS.append(os.getenv("FRONTEND_URL"))
if os.getenv("BACKEND_DOMAIN"):
    CSRF_TRUSTED_ORIGINS.append(f"https://{os.getenv('BACKEND_DOMAIN')}")

# ==========================================
# 9. DOCS (DRF SPECTACULAR)
# ==========================================
SPECTACULAR_SETTINGS = {
    "TITLE": "Data Obits Institute API",
    "DESCRIPTION": "Learning platform backend",
    "VERSION": "0.1.0",
}



# Paystack
PAYSTACK_SECRET_KEY = os.getenv("PAYSTACK_SECRET_KEY", "")
PAYSTACK_PUBLIC_KEY = os.getenv("PAYSTACK_PUBLIC_KEY", "")

# ==========================================
# 11. EMAIL (Brevo)
# ==========================================
BREVO_API_KEY = os.getenv("BREVO_API_KEY", "")
EMAIL_BACKEND = "core.email_backend.BrevoBackend"
# Must be the exact email you verified in Brevo
DEFAULT_FROM_EMAIL = os.getenv("DEFAULT_FROM_EMAIL", "dataobitsinstititute260@gmail.com")

FRONTEND_URL = os.getenv("FRONTEND_URL", "http://localhost:5173")

# ==========================================
# 12. FILE UPLOAD LIMITS
# ==========================================
DATA_UPLOAD_MAX_MEMORY_SIZE = 52428800  # 50 MB
FILE_UPLOAD_MAX_MEMORY_SIZE = 52428800  # 50 MB

# ==========================================
# 13. CLOUDINARY STORAGE (Media Files)
# ==========================================
CLOUDINARY_STORAGE = {
    "CLOUD_NAME": os.getenv("CLOUDINARY_CLOUD_NAME"),
    "API_KEY": os.getenv("CLOUDINARY_API_KEY"),
    "API_SECRET": os.getenv("CLOUDINARY_API_SECRET"),
}

# EXPLICIT CONFIGURATION (This is what was missing)
cloudinary.config(
    cloud_name=os.getenv("CLOUDINARY_CLOUD_NAME"),
    api_key=os.getenv("CLOUDINARY_API_KEY"),
    api_secret=os.getenv("CLOUDINARY_API_SECRET"),
    secure=True
)

STORAGES = {
    "default": {
        "BACKEND": "cloudinary_storage.storage.MediaCloudinaryStorage",
    },
    "staticfiles": {
        "BACKEND": "whitenoise.storage.CompressedManifestStaticFilesStorage",
    },
}

# ==========================================
# 14. AXES — LOGIN LOCKOUT
# ==========================================
AXES_FAILURE_LIMIT = 5                # lock after 5 failed attempts
AXES_COOLOFF_TIME = 0.5               # 30 minutes lockout (0.5 hours)
AXES_LOCKOUT_PARAMETERS = ["email"]
AXES_USERNAME_FORM_FIELD = "email"
AXES_LOCK_OUT_AT_FAILURE = True
AXES_USE_USER_AGENT = False
AXES_RESET_ON_SUCCESS = True          # successful login resets counter
AXES_ENABLE_ADMIN = True              # visible in Django admin


AXES_ENABLED = False
