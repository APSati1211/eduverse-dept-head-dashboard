from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    FacultyViewSet, CourseApprovalViewSet, 
    CohortProgressViewSet, IndustryPartnerViewSet, ScheduleEventViewSet
)

router = DefaultRouter()
router.register(r'faculty', FacultyViewSet)
router.register(r'approvals', CourseApprovalViewSet)
router.register(r'cohorts', CohortProgressViewSet)
router.register(r'partners', IndustryPartnerViewSet)
router.register(r'schedule', ScheduleEventViewSet)

urlpatterns = [
    path('', include(router.urls)),
]