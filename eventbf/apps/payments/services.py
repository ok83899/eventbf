import requests
import json
import time
from django.conf import settings

class CinetPayService:
    """Service pour interagir avec l'API CinetPay"""

    def __init__(self):
        self.api_key = settings.CINETPAY_API_KEY
        self.site_id = settings.CINETPAY_SITE_ID
        self.env = settings.CINETPAY_ENV
        
        if self.env == 'sandbox':
            self.base_url = "https://api.cinetpay.com"
        else:
            self.base_url = "https://api.cinetpay.com"

    def initier_paiement(self, montant, email_client, reference=None):
        """
        Initier un paiement avec CinetPay
        """
        url = f"{self.base_url}/v1/api/payment/init"
        
        payload = {
            "amount": str(montant),
            "currency": "XOF",
            "customer_email": email_client,
            "api_key": self.api_key,
            "site_id": self.site_id,
            "order_id": reference or f"EVT-{int(time.time())}",
            "description": "Achat de billet pour événement",
            "notification_url": "http://127.0.0.1:8000/api/payments/webhook/",
            "return_url": "http://localhost:5173/payment/status"
        }
        
        headers = {
            "Content-Type": "application/json"
        }
        
        response = requests.post(url, json=payload, headers=headers)
        return response.json()