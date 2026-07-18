"""
apps/events/serializers.py
Sérialiseurs pour l'API des événements.
"""

from rest_framework import serializers
from .models import Evenement


class EvenementSerializer(serializers.ModelSerializer):
    """Sérialiseur pour l'affichage des événements."""

    organisateur_nom = serializers.SerializerMethodField()
    places_restantes = serializers.IntegerField(read_only=True)
    est_complet = serializers.BooleanField(read_only=True)

    class Meta:
        model = Evenement
        fields = [
            'id',
            'organisateur',
            'organisateur_nom',
            'titre',
            'description',
            'type_event',
            'date_debut',
            'date_fin',
            'lieu',
            'ville',
            'image',
            'capacite',
            'est_gratuit',
            'prix',
            'statut',
            'places_restantes',
            'est_complet',
            'created_at',
            'updated_at',
        ]
        read_only_fields = ['organisateur', 'created_at', 'updated_at']

    def get_organisateur_nom(self, obj):
        """Retourne le nom complet de l'organisateur."""
        return obj.organisateur.nom_complet if obj.organisateur else None


class EvenementListSerializer(serializers.ModelSerializer):
    """Sérialiseur pour la liste des événements (version simplifiée)."""

    organisateur_nom = serializers.SerializerMethodField()
    places_restantes = serializers.IntegerField(read_only=True)

    class Meta:
        model = Evenement
        fields = [
            'id',
            'titre',
            'description',
            'type_event',
            'date_debut',
            'lieu',
            'ville',
            'image',
            'est_gratuit',
            'prix',
            'places_restantes',
            'organisateur_nom',
        ]

    def get_organisateur_nom(self, obj):
        return obj.organisateur.nom_complet if obj.organisateur else None


class EvenementCreateSerializer(serializers.ModelSerializer):
    """Sérialiseur pour la création d'un événement."""

    class Meta:
        model = Evenement
        fields = [
            'titre',
            'description',
            'type_event',
            'date_debut',
            'date_fin',
            'lieu',
            'ville',
            'image',
            'capacite',
            'est_gratuit',
            'prix',
            'statut',
        ]