from rest_framework import viewsets
from rest_framework.permissions import SAFE_METHODS, BasePermission
from .models import Evenement
from .serializers import EvenementCreateSerializer, EvenementSerializer

class EstOrganisateurOuLectureSeule(BasePermission):
    def has_permission(self, request, view):
        if request.method in SAFE_METHODS:
            return True
        # Allow authenticated users to create events (POST), but require organiser for other unsafe methods
        if request.method == 'POST':
            return request.user.is_authenticated
        return request.user.is_authenticated and request.user.est_organisateur

    def has_object_permission(self, request, view, obj):
        if request.method in SAFE_METHODS:
            return True
        # Seul l'organisateur propriétaire de l'événement peut modifier ou supprimer.
        return request.user.is_authenticated and obj.organisateur == request.user

class EvenementViewSet(viewsets.ModelViewSet):
    queryset = Evenement.objects.select_related('organisateur').all()
    permission_classes = [EstOrganisateurOuLectureSeule]
    def get_serializer_class(self):
        if self.action in ('create', 'update', 'partial_update'):
            return EvenementCreateSerializer
        return EvenementSerializer
    def get_queryset(self):
        qs = super().get_queryset()
        type_event = self.request.query_params.get('type')
        if type_event:
            qs = qs.filter(type_event=type_event)
        return qs.order_by('date_debut')

    def perform_create(self, serializer):
        # set the current user as the organisateur
        serializer.save(organisateur=self.request.user)
