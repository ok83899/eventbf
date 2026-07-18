"""
apps/inscriptions/models.py
Modèle Inscription : table de jonction Utilisateur <-> Evenement.
Indispensable pour les événements gratuits (sans ticket) où il faut
quand même suivre qui participe.
"""

from django.conf import settings
from django.db import models

from apps.events.models import Evenement


class Inscription(models.Model):
    """Inscription d'un utilisateur à un événement (avec ou sans ticket payant)."""

    class StatutInscription(models.TextChoices):
        CONFIRME   = 'confirme',   'Confirmée'
        EN_ATTENTE = 'en_attente', 'En attente'
        ANNULE     = 'annule',     'Annulée'

    id            = models.BigAutoField(primary_key=True)

    evenement     = models.ForeignKey(
        Evenement,
        on_delete=models.CASCADE,
        related_name='inscriptions',
        verbose_name="Événement",
    )
    utilisateur   = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='inscriptions',
        verbose_name="Utilisateur",
    )

    statut        = models.CharField(
        max_length=20,
        choices=StatutInscription.choices,
        default=StatutInscription.EN_ATTENTE,
        verbose_name="Statut",
    )

    inscrit_le    = models.DateTimeField(auto_now_add=True, verbose_name="Inscrit le")

    class Meta:
        db_table   = 'inscriptions'
        verbose_name = 'Inscription'
        verbose_name_plural = 'Inscriptions'
        ordering   = ['-inscrit_le']
        constraints = [
            models.UniqueConstraint(
                fields=['evenement', 'utilisateur'],
                name='unique_inscription_par_event',
            )
        ]

    def __str__(self):
        return f"{self.utilisateur.nom_complet} → {self.evenement.titre} ({self.get_statut_display()})"
