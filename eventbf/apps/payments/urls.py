from django.urls import path
from .views import initier_paiement

urlpatterns = [
    path('init/', initier_paiement, name='initier_paiement'),
]