from django.urls import path, include
from rest_framework.routers import DefaultRouter

from .views import AIViewSet
from .api_views import CareerCoachView, ResumeEnhanceView

router = DefaultRouter()
router.register(r'', AIViewSet, basename='ai')

app_name = 'ai'

urlpatterns = [
    path('career-coach/', CareerCoachView.as_view(), name='career-coach'),
    path('resume-enhance/', ResumeEnhanceView.as_view(), name='resume-enhance'),
    path('', include(router.urls)),
]
