from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
import json
import uuid
from datetime import datetime

@csrf_exempt
def initier_paiement(request):
    """Simuler un paiement pour le développement"""
    if request.method != 'POST':
        return JsonResponse({'error': 'Méthode non autorisée'}, status=405)
    
    try:
        data = json.loads(request.body)
        montant = data.get('montant', 1000)
        email = data.get('email', 'test@example.com')
        
        # Simuler une réponse de paiement réussi
        payment_data = {
            "code": 201,
            "status": "SUCCESS",
            "message": "Paiement initié avec succès (SIMULATION)",
            "data": {
                "transaction_id": f"SIM-{uuid.uuid4().hex[:10].upper()}",
                "amount": montant,
                "currency": "XOF",
                "email": email,
                "status": "PENDING",
                "payment_url": "http://localhost:5173/payment/simulation",
                "created_at": datetime.now().isoformat()
            }
        }
        
        return JsonResponse(payment_data, status=200)
        
    except Exception as e:
        return JsonResponse({'error': str(e)}, status=500)