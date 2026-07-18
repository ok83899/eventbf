"""
apps/accounts/models.py
Modèle utilisateur personnalisé avec rôles organisateur/participant.
"""

from django.contrib.auth.models import AbstractBaseUser, BaseUserManager, PermissionsMixin
from django.db import models


class UtilisateurManager(BaseUserManager):
    """Manager personnalisé : email comme identifiant principal."""

    def create_user(self, email, nom, prenom, password=None, **extra_fields):
        if not email:
            raise ValueError("L'adresse email est obligatoire.")
        email = self.normalize_email(email)
        user = self.model(email=email, nom=nom, prenom=prenom, **extra_fields)
        user.set_password(password)
        user.save(using=self._db)
        return user

    def create_superuser(self, email, nom, prenom, password=None, **extra_fields):
        extra_fields.setdefault('is_staff', True)
        extra_fields.setdefault('is_superuser', True)
        extra_fields.setdefault('role', Utilisateur.Role.ADMIN)
        return self.create_user(email, nom, prenom, password, **extra_fields)


class Utilisateur(AbstractBaseUser, PermissionsMixin):
    """
    Utilisateur de la plateforme.
    Un même compte peut organiser ET participer à des événements.
    Le rôle détermine les permissions dans l'interface.
    """

    class Role(models.TextChoices):
        PARTICIPANT  = 'participant',  'Participant'
        ORGANISATEUR = 'organisateur', 'Organisateur'
        ADMIN        = 'admin',        'Administrateur'

    id       = models.BigAutoField(primary_key=True)
    nom      = models.CharField(max_length=100, verbose_name="Nom")
    prenom   = models.CharField(max_length=100, verbose_name="Prénom")
    email    = models.EmailField(unique=True, verbose_name="Email")

    role     = models.CharField(
        max_length=20,
        choices=Role.choices,
        default=Role.PARTICIPANT,
        verbose_name="Rôle",
    )

    photo    = models.ImageField(
        upload_to='profils/',
        null=True,
        blank=True,
        verbose_name="Photo de profil",
    )

    telephone  = models.CharField(max_length=20, blank=True, verbose_name="Téléphone")
    bio        = models.TextField(blank=True, verbose_name="Biographie")
    ville      = models.CharField(max_length=100, blank=True, verbose_name="Ville")

    is_active  = models.BooleanField(default=True)
    is_staff   = models.BooleanField(default=False)

    created_at = models.DateTimeField(auto_now_add=True, verbose_name="Inscrit le")
    updated_at = models.DateTimeField(auto_now=True, verbose_name="Modifié le")

    objects = UtilisateurManager()

    USERNAME_FIELD  = 'email'
    REQUIRED_FIELDS = ['nom', 'prenom']

    class Meta:
        db_table   = 'utilisateurs'
        verbose_name = 'Utilisateur'
        verbose_name_plural = 'Utilisateurs'
        ordering   = ['-created_at']

    def __str__(self):
        return f"{self.prenom} {self.nom} <{self.email}>"

    @property
    def nom_complet(self):
        return f"{self.prenom} {self.nom}"

    @property
    def est_organisateur(self):
        return self.role in (self.Role.ORGANISATEUR, self.Role.ADMIN)
