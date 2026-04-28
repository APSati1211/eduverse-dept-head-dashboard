from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated
from .models import Faculty, CourseApproval, CohortProgress, IndustryPartner, ScheduleEvent
from .serializers import (
    FacultySerializer, CourseApprovalSerializer, 
    CohortProgressSerializer, IndustryPartnerSerializer, ScheduleEventSerializer
)

class FacultyViewSet(viewsets.ModelViewSet):
    queryset = Faculty.objects.all()
    serializer_class = FacultySerializer
    permission_classes = [IsAuthenticated]

class CourseApprovalViewSet(viewsets.ModelViewSet):
    queryset = CourseApproval.objects.all().order_by('-submitted_date')
    serializer_class = CourseApprovalSerializer
    permission_classes = [IsAuthenticated]

class CohortProgressViewSet(viewsets.ModelViewSet):
    queryset = CohortProgress.objects.all()
    serializer_class = CohortProgressSerializer
    permission_classes = [IsAuthenticated]

class IndustryPartnerViewSet(viewsets.ModelViewSet):
    queryset = IndustryPartner.objects.all()
    serializer_class = IndustryPartnerSerializer
    permission_classes = [IsAuthenticated]

class ScheduleEventViewSet(viewsets.ModelViewSet):
    queryset = ScheduleEvent.objects.all().order_by('event_time')
    serializer_class = ScheduleEventSerializer
    permission_classes = [IsAuthenticated]
