from django.db import models

class Faculty(models.Model):
    user = models.OneToOneField('auth.User', on_delete=models.CASCADE, null=True, blank=True)
    name = models.CharField(max_length=100)
    email = models.EmailField(blank=True, null=True)
    department_code = models.CharField(max_length=50, blank=True, null=True)
    active_courses = models.IntegerField(default=0)
    ai_usage_percent = models.IntegerField(default=0)
    engagement_percent = models.IntegerField(default=0)
    avg_response_time = models.CharField(max_length=50) # e.g., "2 hrs"

    def __str__(self):
        return self.name

class CourseApproval(models.Model):
    title = models.CharField(max_length=200)
    author = models.ForeignKey(Faculty, on_delete=models.CASCADE)
    submission_type = models.CharField(max_length=100) # e.g., "New Graph", "AI Quiz Gen"
    status = models.CharField(max_length=50, default="Pending Review")
    submitted_date = models.DateField(auto_now_add=True)

    def __str__(self):
        return self.title

class CohortProgress(models.Model):
    cohort_name = models.CharField(max_length=100) # e.g., "CS-2024-A"
    primary_course = models.CharField(max_length=100)
    avg_mastery = models.IntegerField() # e.g., 82
    at_risk_students = models.IntegerField(default=0)
    status = models.CharField(max_length=100) # e.g., "On Track", "Needs Intervention"

    def __str__(self):
        return self.cohort_name

class IndustryPartner(models.Model):
    company = models.CharField(max_length=100)
    engagement_type = models.CharField(max_length=100) # e.g., "Capstone Sponsor"
    status = models.CharField(max_length=50, default="Active")
    next_event = models.CharField(max_length=200)

    def __str__(self):
        return self.company

class ScheduleEvent(models.Model):
    title = models.CharField(max_length=200)
    event_time = models.TimeField()
    event_type = models.CharField(max_length=100) # e.g., "Live Class", "Internal Meeting"
    host = models.CharField(max_length=100)

    def __str__(self):
        return self.title