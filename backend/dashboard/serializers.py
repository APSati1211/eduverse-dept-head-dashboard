from rest_framework import serializers
from .models import Faculty, CourseApproval, CohortProgress, IndustryPartner, ScheduleEvent

class FacultySerializer(serializers.ModelSerializer):
    class Meta:
        model = Faculty
        fields = '__all__'

class CourseApprovalSerializer(serializers.ModelSerializer):
    author_name = serializers.StringRelatedField(source='author', read_only=True)

    class Meta:
        model = CourseApproval
        fields = '__all__'

class CohortProgressSerializer(serializers.ModelSerializer):
    class Meta:
        model = CohortProgress
        fields = '__all__'

class IndustryPartnerSerializer(serializers.ModelSerializer):
    class Meta:
        model = IndustryPartner
        fields = '__all__'

class ScheduleEventSerializer(serializers.ModelSerializer):
    class Meta:
        model = ScheduleEvent
        fields = '__all__'