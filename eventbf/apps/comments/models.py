"""
apps/comments/models.py
Modèle Commentaire : avis, questions et annonces sur un événement.
Supporte les réponses imbriquées via parent_id (auto-référence).
"""

from django.conf import settings
from django.core.validators import MaxValueValidator, MinValueValidator
from django.db import models

from apps.events.models import Evenement


class Commentaire(models.Model):
    """Commentaire, avis ou question posté par un utilisateur sur un événement."""

    class TypeCommentaire(models.TextChoices):
        AVIS      = 'avis',      'Avis'
        QUESTION  = 'question',  'Question'
        ANNONCE   = 'annonce',   'Annonce'

    id          = models.BigAutoField(primary_key=True)

    evenement   = models.ForeignKey(
        Evenement,
        on_delete=models.CASCADE,
        related_name='commentaires',
        verbose_name="Événement",
    )
    auteur      = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='commentaires',
        verbose_name="Auteur",
    )
    parent      = models.ForeignKey(
        'self',
        on_delete=models.CASCADE,
        null=True,
        blank=True,
        related_name='reponses',
        verbose_name="Commentaire parent",
    )

    type_com    = models.CharField(
        max_length=20,
        choices=TypeCommentaire.choices,
        default=TypeCommentaire.AVIS,
        verbose_name="Type de commentaire",
    )
    contenu     = models.TextField(verbose_name="Contenu")
    note        = models.PositiveSmallIntegerField(
        null=True,
        blank=True,
        validators=[MinValueValidator(1), MaxValueValidator(5)],
        verbose_name="Note (1 à 5 étoiles)",
    )

    created_at  = models.DateTimeField(auto_now_add=True)
    updated_at  = models.DateTimeField(auto_now=True)

    class Meta:
        db_table   = 'commentaires'
        verbose_name = 'Commentaire'
        verbose_name_plural = 'Commentaires'
        ordering   = ['-created_at']

    def __str__(self):
        return f"{self.auteur.nom_complet} sur {self.evenement.titre} ({self.get_type_com_display()})"

    @property
    def est_reponse(self):
        return self.parent_id is not None
