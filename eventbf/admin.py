from django.contrib import admin

from .models import Ticket


@admin.register(Ticket)
class TicketAdmin(admin.ModelAdmin):
    list_display = ('num_ticket', 'evenement', 'acheteur', 'type_ticket', 'prix', 'statut', 'created_at')
    list_filter = ('type_ticket', 'statut')
    search_fields = ('num_ticket', 'evenement__titre', 'acheteur__email')
    readonly_fields = ('num_ticket', 'qr_code')
    autocomplete_fields = ('evenement', 'acheteur')
