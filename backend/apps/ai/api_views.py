"""
QalaJob AI — Additional AI API Views
Career Coach and Resume Enhancement endpoints.
"""

import logging

from rest_framework import status
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.throttling import UserRateThrottle

from .services.openrouter_client import career_coach_chat, enhance_resume

logger = logging.getLogger('apps')


class AIRateThrottle(UserRateThrottle):
    rate = '30/hour'


class CareerCoachView(APIView):
    """
    Simple career coach endpoint.

    POST /api/v1/ai/career-coach/
    {"message": "How do I become a frontend developer?"}
    """
    permission_classes = [IsAuthenticated]
    throttle_classes = [AIRateThrottle]

    def post(self, request):
        message = request.data.get('message', '')

        if not message:
            return Response(
                {'message': 'Message is required'},
                status=status.HTTP_400_BAD_REQUEST,
            )

        try:
            reply = career_coach_chat(message)

            if not reply:
                reply = "I'm temporarily unavailable. Please try again."

            return Response({'reply': reply})

        except Exception as e:
            logger.error(f"Career coach error: {e}")
            return Response(
                {'message': 'Error in career coach'},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR,
            )


class ResumeEnhanceView(APIView):
    """
    Enhance a resume with AI.

    POST /api/v1/ai/resume-enhance/
    {"resume": "My resume text..."}
    """
    permission_classes = [IsAuthenticated]
    throttle_classes = [AIRateThrottle]

    def post(self, request):
        resume_text = request.data.get('resume', '')

        if not resume_text:
            return Response(
                {'message': 'Resume text is required'},
                status=status.HTTP_400_BAD_REQUEST,
            )

        try:
            enhanced = enhance_resume(resume_text)

            if not enhanced:
                return Response(
                    {'message': 'AI service is temporarily unavailable'},
                    status=status.HTTP_503_SERVICE_UNAVAILABLE,
                )

            return Response({'enhancedResume': enhanced})

        except Exception as e:
            logger.error(f"Resume enhance error: {e}")
            return Response(
                {'message': 'Error enhancing resume'},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR,
            )
