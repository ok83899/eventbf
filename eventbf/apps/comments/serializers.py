from rest_framework import serializers

from apps.accounts.serializers import UtilisateurSerializer
from apps.events.serializers import EvenementSerializer
from .models import Commentaire


class CommentaireSerializer(serializers.ModelSerializer):
    auteur = UtilisateurSerializer(read_only=True)
    evenement = EvenementSerializer(read_only=True)
    reponses = serializers.SerializerMethodField()

    class Meta:
        model = Commentaire
        fields = [
            'id',
            'evenement',
            'auteur',
            'parent',
            'type_com',
            'contenu',
            'note',
            'created_at',
            'updated_at',
            'reponses',
        ]
        read_only_fields = ['id', 'auteur', 'evenement', 'created_at', 'updated_at', 'reponses']

    def get_reponses(self, obj):
        return CommentaireSerializer(obj.reponses.all(), many=True).data


class CommentaireCreateSerializer(serializers.ModelSerializer):
    evenement_id = serializers.IntegerField(write_only=True)

    class Meta:
        model = Commentaire
        fields = ['evenement_id', 'parent', 'type_com', 'contenu', 'note']

    def create(self, validated_data):
        evenement_id = validated_data.pop('evenement_id')
        validated_data['evenement_id'] = evenement_id
        return super().create(validated_data)
