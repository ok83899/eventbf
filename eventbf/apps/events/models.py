"""
apps/events/models.py
Modèle Evenement : ateliers, conférences, activités culturelles ou sportives.
"""

from django.conf import settings
from django.db import models


class Evenement(models.Model):
    """Un événement communautaire créé par un organisateur."""

    class TypeEvenement(models.TextChoices):
        ATELIER     = 'atelier',     'Atelier'
        CONFERENCE  = 'conference',  'Conférence'
        CULTURE     = 'culture',     'Culture'
        SPORT       = 'sport',       'Sport'
        MUSIQUE     = 'musique',     'Musique'

    class Statut(models.TextChoices):
        BROUILLON = 'brouillon', 'Brouillon'
        PUBLIE    = 'publie',    'Publié'
        ANNULE    = 'annule',    'Annulé'
        TERMINE   = 'termine',   'Terminé'

    id            = models.BigAutoField(primary_key=True)
    organisateur  = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='evenements_organises',
        verbose_name="Organisateur",
    )

    titre         = models.CharField(max_length=200, verbose_name="Titre")
    description   = models.TextField(verbose_name="Description")
    type_event    = models.CharField(
        max_length=20,
        choices=TypeEvenement.choices,
        verbose_name="Type d'événement",
    )

    date_debut    = models.DateTimeField(verbose_name="Date de début")
    date_fin      = models.DateTimeField(verbose_name="Date de fin")
    lieu          = models.CharField(max_length=255, verbose_name="Lieu")
    ville         = models.CharField(max_length=100, default="Ouagadougou", verbose_name="Ville")

    image         = models.ImageField(
        upload_to='evenements/',
        null=True,
        blank=True,
        verbose_name="Image de couverture",
    )

    capacite      = models.PositiveIntegerField(verbose_name="Capacité maximale")
    est_gratuit   = models.BooleanField(default=False, verbose_name="Événement gratuit")
    prix          = models.DecimalField(
        max_digits=10,
        decimal_places=0,
        null=True,
        blank=True,
        verbose_name="Prix (FCFA)"
    )

    statut        = models.CharField(
        max_length=20,
        choices=Statut.choices,
        default=Statut.BROUILLON,
        verbose_name="Statut",
    )

    created_at    = models.DateTimeField(auto_now_add=True)
    updated_at    = models.DateTimeField(auto_now=True)

    class Meta:
        db_table   = 'evenements'
        verbose_name = 'Événement'
        verbose_name_plural = 'Événements'
        ordering   = ['-date_debut']
        indexes = [
            models.Index(fields=['date_debut']),
            models.Index(fields=['type_event']),
            models.Index(fields=['statut']),
        ]

    def __str__(self):
        return f"{self.titre} ({self.get_type_event_display()})"

    @property
    def places_restantes(self):
        """Calcule les places encore disponibles à partir des inscriptions confirmées."""
        nb_inscrits = self.inscriptions.filter(statut='confirme').count()
        return max(self.capacite - nb_inscrits, 0)

    @property
    def est_complet(self):
        return self.places_restantes <= 0
