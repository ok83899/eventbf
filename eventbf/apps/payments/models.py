from django.db import models
from django.conf import settings

class Payment(models.Model):
    """Transaction de paiement via CinetPay."""

    class Status(models.TextChoices):
        PENDING = 'pending', 'En attente'
        SUCCESS = 'success', 'Réussi'
        FAILED = 'failed', 'Échoué'
        CANCELLED = 'cancelled', 'Annulé'

    ticket = models.OneToOneField(
        'tickets.Ticket',
        on_delete=models.CASCADE,
        related_name='payment',
        verbose_name="Ticket"
    )
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='payments',
        verbose_name="Utilisateur"
    )
    transaction_id = models.CharField(
        max_length=100,
        unique=True,
        blank=True,
        verbose_name="ID Transaction"
    )
    amount = models.DecimalField(
        max_digits=10,
        decimal_places=0,
        verbose_name="Montant (FCFA)"
    )
    status = models.CharField(
        max_length=20,
        choices=Status.choices,
        default=Status.PENDING,
        verbose_name="Statut"
    )
    payment_method = models.CharField(
        max_length=50,
        blank=True,
        verbose_name="Moyen de paiement"
    )
    cinetpay_response = models.JSONField(
        default=dict,
        blank=True,
        verbose_name="Réponse CinetPay"
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'payments'
        app_label = 'payments'
        verbose_name = 'Paiement'
        verbose_name_plural = 'Paiements'
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.transaction_id} - {self.amount} FCFA - {self.status}"