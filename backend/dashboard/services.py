import requests
from django.conf import settings
import logging

logger = logging.getLogger(__name__)


class ServiceBroker:
    """
    Handles communication from the Department Head Dashboard
    to other microservices in the EduVerse ecosystem.
    """

    @staticmethod
    def _send_event(service_name, endpoint, payload, method='POST'):
        base_url = settings.MICROSERVICES.get(service_name)
        if not base_url:
            logger.error(f"Service URL for {service_name} not found.")
            return False

        url = f"{base_url}/{endpoint}"
        try:
            headers = {
                'Content-Type': 'application/json',
                'X-Service-Auth': 'superadmin-secret'
            }
            if method.upper() == 'POST':
                response = requests.post(url, json=payload, headers=headers, timeout=5)
            elif method.upper() == 'GET':
                response = requests.get(url, params=payload, headers=headers, timeout=5)
            else:
                response = requests.request(method, url, json=payload, headers=headers, timeout=5)
            response.raise_for_status()
            return True
        except requests.exceptions.RequestException as e:
            logger.error(f"Failed to communicate with {service_name} at {url}: {e}")
            return False

    @classmethod
    def notify_org_of_approval(cls, approval_data):
        """Notifies Organization LMS of a course approval decision."""
        payload = {
            "approval_id": approval_data.get("id"),
            "course_title": approval_data.get("title"),
            "status": approval_data.get("status", "Approved"),
            "reviewed_by": approval_data.get("reviewed_by", ""),
            "dept_code": approval_data.get("dept_code", ""),
        }
        return cls._send_event('ORGANIZATION_LMS', 'sync-course-approval/', payload)

    @classmethod
    def sync_cohort_to_student(cls, cohort_data):
        """Notifies Student Dashboard of cohort progress updates."""
        payload = {
            "cohort_name": cohort_data.get("cohort_name"),
            "primary_course": cohort_data.get("primary_course"),
            "avg_mastery": cohort_data.get("avg_mastery"),
            "at_risk_students": cohort_data.get("at_risk_students", 0),
            "status": cohort_data.get("status", "On Track"),
        }
        return cls._send_event('STUDENT', 'sync-cohort/', payload)

    @classmethod
    def sync_faculty_to_org(cls, faculty_data):
        """Notifies Organization LMS of faculty performance updates."""
        payload = {
            "faculty_id": faculty_data.get("id"),
            "name": faculty_data.get("name"),
            "department_code": faculty_data.get("department_code"),
            "active_courses": faculty_data.get("active_courses", 0),
            "ai_usage_percent": faculty_data.get("ai_usage_percent", 0),
            "engagement_percent": faculty_data.get("engagement_percent", 0),
        }
        return cls._send_event('ORGANIZATION_LMS', 'sync-faculty/', payload)

    @classmethod
    def notify_super_admin_of_alert(cls, alert_data):
        """Notifies Super Admin of a compliance or system alert."""
        payload = {
            "title": alert_data.get("title"),
            "description": alert_data.get("description"),
            "department": alert_data.get("department", ""),
            "severity": alert_data.get("severity", "Medium"),
            "source": "department_head_dashboard",
        }
        return cls._send_event('SUPER_ADMIN', 'sync-alert/', payload)

    @classmethod
    def notify_faculty_of_approval(cls, approval_data):
        """Notifies Faculty Dashboard of a course approval decision."""
        payload = {
            "course_title": approval_data.get("title"),
            "status": approval_data.get("status", "Approved"),
            "reviewer": approval_data.get("reviewed_by", "Department Head"),
            "feedback": approval_data.get("feedback", ""),
        }
        return cls._send_event('FACULTY', 'notify-course-approval-decision/', payload)

