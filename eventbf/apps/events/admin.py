from django.contrib import admin

from .models import Evenement


@admin.register(Evenement)
class EvenementAdmin(admin.ModelAdmin):
    list_display = ('titre', 'type_event', 'organisateur', 'date_debut', 'lieu', 'statut', 'places_restantes')
    list_filter = ('type_event', 'statut', 'est_gratuit')
    search_fields = ('titre', 'lieu', 'ville', 'organisateur__email')
    date_hierarchy = 'date_debut'
    autocomplete_fields = ('organisateur',)
