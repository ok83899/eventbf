from django.contrib import admin

from .models import Inscription


@admin.register(Inscription)
class InscriptionAdmin(admin.ModelAdmin):
    list_display = ('evenement', 'utilisateur', 'statut', 'inscrit_le')
    list_filter = ('statut',)
    search_fields = ('evenement__titre', 'utilisateur__email')
    autocomplete_fields = ('evenement', 'utilisateur')
