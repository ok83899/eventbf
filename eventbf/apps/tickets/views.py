from rest_framework import permissions, viewsets

from .models import Ticket
from .serializers import TicketSerializer, TicketCreateSerializer


class TicketViewSet(viewsets.ModelViewSet):
    queryset = Ticket.objects.select_related('evenement', 'acheteur').all()
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        queryset = self.queryset.filter(acheteur=self.request.user)
        evenement_id = self.request.query_params.get('event')
        if evenement_id:
            queryset = queryset.filter(evenement_id=evenement_id)
        return queryset.order_by('-created_at')

    def get_serializer_class(self):
        if self.action == 'create':
            return TicketCreateSerializer
        return TicketSerializer

    def perform_create(self, serializer):
        serializer.save(acheteur=self.request.user)
