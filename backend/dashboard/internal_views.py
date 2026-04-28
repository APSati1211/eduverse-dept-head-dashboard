from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework import status
from django.contrib.auth.models import User

from .permissions import IsServiceAuth
from .models import Faculty, CourseApproval


@api_view(['POST'])
@permission_classes([IsServiceAuth])
def internal_sync_department(request):
    """
    Receives department sync payload from Super Admin or Organization LMS.
    Creates/updates a Faculty record representing the department head.
    """
    data = request.data
    dept_name = data.get('dept_name')
    dept_code = data.get('dept_code')
    faculty_count = data.get('faculty_count', 0)

    if not dept_name or not dept_code:
        return Response({"error": "dept_name and dept_code are required"}, status=status.HTTP_400_BAD_REQUEST)

    faculty, created = Faculty.objects.get_or_create(
        department_code=dept_code,
        defaults={
            'name': f"Head - {dept_name}",
            'active_courses': 0,
            'ai_usage_percent': 0,
            'engagement_percent': 0,
            'avg_response_time': '2 hrs'
        }
    )

    return Response({
        "status": "success",
        "message": f"Department {dept_name} synced.",
        "created": created,
        "faculty_id": faculty.id
    })


@api_view(['POST'])
@permission_classes([IsServiceAuth])
def internal_create_dept_head_user(request):
    """
    Receives department head user creation payload from Organization LMS.
    Creates a Django User and linked Faculty record.
    """
    data = request.data
    email = data.get('email')
    name = data.get('name')
    password = data.get('password')
    dept_code = data.get('dept_code')
    dept_name = data.get('dept_name')

    if not email or not password:
        return Response({"error": "email and password are required"}, status=status.HTTP_400_BAD_REQUEST)

    user, created = User.objects.get_or_create(
        username=email,
        defaults={
            'email': email,
            'first_name': name or "Department Head",
            'is_active': True
        }
    )

    if created:
        user.set_password(password)
        user.save()

    faculty, _ = Faculty.objects.update_or_create(
        department_code=dept_code,
        defaults={
            'user': user,
            'name': name or f"Head - {dept_name}",
            'email': email,
            'active_courses': 0,
            'ai_usage_percent': 0,
            'engagement_percent': 0,
            'avg_response_time': '2 hrs'
        }
    )

    return Response({
        "status": "success",
        "user_id": user.id,
        "faculty_id": faculty.id,
        "created": created,
        "message": f"Department head account for {email} {'created' if created else 'updated'}."
    }, status=status.HTTP_201_CREATED if created else status.HTTP_200_OK)


@api_view(['POST'])
@permission_classes([IsServiceAuth])
def internal_notify_course_approval(request):
    """
    Receives course approval notification from Super Admin or Organization LMS.
    Creates a pending CourseApproval record.
    """
    data = request.data
    course_title = data.get('course_title')
    author_name = data.get('author_name')
    dept_code = data.get('dept_code')

    if not course_title:
        return Response({"error": "course_title is required"}, status=status.HTTP_400_BAD_REQUEST)

    # Find or create a faculty placeholder for the author
    faculty, _ = Faculty.objects.get_or_create(
        name=author_name or "Unknown Faculty",
        defaults={
            'active_courses': 0,
            'ai_usage_percent': 0,
            'engagement_percent': 0,
            'avg_response_time': '2 hrs'
        }
    )

    approval = CourseApproval.objects.create(
        title=course_title,
        author=faculty,
        submission_type="Cross-Service Sync",
        status="Pending Review"
    )

    return Response({
        "status": "success",
        "message": f"Course approval '{course_title}' created.",
        "approval_id": approval.id
    }, status=status.HTTP_201_CREATED)

