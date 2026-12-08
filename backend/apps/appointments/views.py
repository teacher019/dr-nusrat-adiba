from rest_framework import generics
from rest_framework.permissions import AllowAny
from rest_framework.throttling import AnonRateThrottle

from .models import Appointment
from .serializers import AppointmentSerializer


class AppointmentCreateView(generics.CreateAPIView):

    queryset = Appointment.objects.all()

    serializer_class = AppointmentSerializer

    permission_classes = [AllowAny]

    authentication_classes = []

    throttle_classes = [AnonRateThrottle]