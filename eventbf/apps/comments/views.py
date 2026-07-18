from rest_framework import permissions, viewsets

from .models import Commentaire
from .serializers import CommentaireSerializer, CommentaireCreateSerializer


class CommentaireViewSet(viewsets.ModelViewSet):
    queryset = Commentaire.objects.select_related('evenement', 'auteur').prefetch_related('reponses').all()
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

    def get_queryset(self):
        queryset = self.queryset
        evenement_id = self.request.query_params.get('event')
        if evenement_id:
            queryset = queryset.filter(evenement_id=evenement_id)
        return queryset.order_by('-created_at')

    def get_serializer_class(self):
        if self.action == 'create':
            return CommentaireCreateSerializer
        return CommentaireSerializer

    def perform_create(self, serializer):
        serializer.save(auteur=self.request.user)
