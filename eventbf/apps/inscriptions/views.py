from rest_framework import permissions, viewsets

from .models import Inscription
from .serializers import InscriptionSerializer, InscriptionCreateSerializer


class InscriptionViewSet(viewsets.ModelViewSet):
    queryset = Inscription.objects.select_related('evenement', 'utilisateur').all()
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        queryset = self.queryset.filter(utilisateur=self.request.user)
        evenement_id = self.request.query_params.get('event')
        if evenement_id:
            queryset = queryset.filter(evenement_id=evenement_id)
        return queryset.order_by('-inscrit_le')

    def get_serializer_class(self):
        if self.action == 'create':
            return InscriptionCreateSerializer
        return InscriptionSerializer

    def perform_create(self, serializer):
        serializer.save(utilisateur=self.request.user)
