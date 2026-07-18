"""
apps/tickets/models.py
Modèle Ticket : un ticket = un événement + un utilisateur (acheteur).
"""

import uuid

from django.conf import settings
from django.db import models

from apps.events.models import Evenement


class Ticket(models.Model):
    """Billet acheté par un utilisateur pour un événement donné."""

    class TypeTicket(models.TextChoices):
        STANDARD = 'standard', 'Standard'
        VIP      = 'vip',      'VIP'
        GRATUIT  = 'gratuit',  'Gratuit'

    class StatutTicket(models.TextChoices):
        RESERVE  = 'reserve', 'Réservé'
        PAYE     = 'paye',    'Payé'
        ANNULE   = 'annule',  'Annulé'
        UTILISE  = 'utilise', 'Utilisé (scanné à l\'entrée)'

    id          = models.BigAutoField(primary_key=True)

    evenement   = models.ForeignKey(
        Evenement,
        on_delete=models.CASCADE,
        related_name='tickets',
        verbose_name="Événement",
    )
    acheteur    = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='tickets_achetes',
        verbose_name="Acheteur",
    )

    type_ticket = models.CharField(
        max_length=20,
        choices=TypeTicket.choices,
        default=TypeTicket.STANDARD,
        verbose_name="Type de ticket",
    )
    nom_ticket  = models.CharField(max_length=100, verbose_name="Nom du ticket")
    num_ticket  = models.CharField(
        max_length=20,
        unique=True,
        editable=False,
        verbose_name="Numéro de ticket",
    )
    prix        = models.DecimalField(max_digits=10, decimal_places=0, verbose_name="Prix (FCFA)")

    statut      = models.CharField(
        max_length=20,
        choices=StatutTicket.choices,
        default=StatutTicket.RESERVE,
        verbose_name="Statut",
    )
    qr_code     = models.CharField(max_length=255, blank=True, verbose_name="QR code")

    created_at  = models.DateTimeField(auto_now_add=True)
    updated_at  = models.DateTimeField(auto_now=True)

    class Meta:
        db_table   = 'tickets'
        verbose_name = 'Ticket'
        verbose_name_plural = 'Tickets'
        ordering   = ['-created_at']
        constraints = [
            models.UniqueConstraint(
                fields=['evenement', 'acheteur', 'type_ticket'],
                condition=models.Q(statut='reserve'),
                name='unique_reservation_active',
            )
        ]

    def save(self, *args, **kwargs):
        if not self.num_ticket:
            self.num_ticket = f"EVT-{uuid.uuid4().hex[:10].upper()}"
        if not self.qr_code:
            self.qr_code = self.num_ticket
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.num_ticket} — {self.evenement.titre} ({self.acheteur.nom_complet})"
