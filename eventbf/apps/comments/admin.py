from django.contrib import admin

from .models import Commentaire


@admin.register(Commentaire)
class CommentaireAdmin(admin.ModelAdmin):
    list_display = ('evenement', 'auteur', 'type_com', 'note', 'created_at', 'est_reponse')
    list_filter = ('type_com',)
    search_fields = ('evenement__titre', 'auteur__email', 'contenu')
    autocomplete_fields = ('evenement', 'auteur', 'parent')
