from django.shortcuts import get_object_or_404
from rest_framework import serializers

from apps.events.models import Evenement
from apps.events.serializers import EvenementSerializer
from apps.accounts.serializers import UtilisateurSerializer
from .models import Inscription


class InscriptionSerializer(serializers.ModelSerializer):
    evenement = EvenementSerializer(read_only=True)
    utilisateur = UtilisateurSerializer(read_only=True)

    class Meta:
        model = Inscription
        fields = [
            'id',
            'evenement',
            'utilisateur',
            'statut',
            'inscrit_le',
        ]
        read_only_fields = ['id', 'evenement', 'utilisateur', 'statut', 'inscrit_le']


class InscriptionCreateSerializer(serializers.ModelSerializer):
    evenement_id = serializers.IntegerField(write_only=True)

    class Meta:
        model = Inscription
        fields = ['evenement_id']

    def validate_evenement_id(self, value):
        get_object_or_404(Evenement, pk=value)
        return value

    def create(self, validated_data):
        evenement_id = validated_data.pop('evenement_id')
        evenement = get_object_or_404(Evenement, pk=evenement_id)
        return Inscription.objects.create(evenement=evenement, **validated_data)
