from django.contrib import admin
from django.urls import path, include
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from dashboard.internal_views import (
    internal_sync_department,
    internal_create_dept_head_user,
    internal_notify_course_approval
)

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include('dashboard.urls')), # Points all API traffic to our dashboard app
    path('api/auth/token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('api/auth/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),

    # Internal Microservice Endpoints
    path('api/internal/sync-department/', internal_sync_department, name='internal-sync-department'),
    path('api/internal/create-dept-head-user/', internal_create_dept_head_user, name='internal-create-dept-head-user'),
    path('api/internal/notify-course-approval/', internal_notify_course_approval, name='internal-notify-course-approval'),
]
