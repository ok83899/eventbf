from django.shortcuts import get_object_or_404
from rest_framework import serializers

from apps.events.models import Evenement
from apps.events.serializers import EvenementSerializer
from apps.accounts.serializers import UtilisateurSerializer
from .models import Ticket


class TicketSerializer(serializers.ModelSerializer):
    evenement = EvenementSerializer(read_only=True)
    acheteur = UtilisateurSerializer(read_only=True)

    class Meta:
        model = Ticket
        fields = [
            'id',
            'evenement',
            'acheteur',
            'type_ticket',
            'nom_ticket',
            'num_ticket',
            'prix',
            'statut',
            'qr_code',
            'created_at',
            'updated_at',
        ]
        read_only_fields = [
            'id',
            'evenement',
            'acheteur',
            'num_ticket',
            'statut',
            'qr_code',
            'created_at',
            'updated_at',
        ]


class TicketCreateSerializer(serializers.ModelSerializer):
    evenement_id = serializers.IntegerField(write_only=True)

    class Meta:
        model = Ticket
        fields = ['evenement_id', 'type_ticket', 'nom_ticket', 'prix']

    def validate_evenement_id(self, value):
        get_object_or_404(Evenement, pk=value)
        return value

    def create(self, validated_data):
        evenement_id = validated_data.pop('evenement_id')
        evenement = get_object_or_404(Evenement, pk=evenement_id)
        return Ticket.objects.create(evenement=evenement, **validated_data)
