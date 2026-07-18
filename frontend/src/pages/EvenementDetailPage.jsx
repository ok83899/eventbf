import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const EvenementDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [evenement, setEvenement] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Récupérer l'utilisateur depuis le localStorage
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }

    const fetchEvenement = async () => {
      try {
        const token = localStorage.getItem('access_token');
        const response = await fetch(`http://127.0.0.1:8000/api/events/${id}/`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        const data = await response.json();
        setEvenement(data);
      } catch (err) {
        setError('Impossible de charger l\'événement');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchEvenement();
  }, [id]);

  const handlePayment = async () => {
    try {
      const token = localStorage.getItem('access_token');
      const response = await fetch('http://127.0.0.1:8000/api/payments/init/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          montant: evenement.prix,
          email: user?.email || 'test@example.com'
        })
      });
      
      const data = await response.json();
      console.log('Réponse paiement:', data);
      
      if (data.status === 'SUCCESS') {
        alert('Paiement initié avec succès !');
        navigate('/tickets');
      } else {
        alert('Erreur lors du paiement');
      }
    } catch (error) {
      console.error('Erreur:', error);
      alert('Erreur de connexion');
    }
  };

  const handleReservation = async () => {
    try {
      const token = localStorage.getItem('access_token');
      const response = await fetch('http://127.0.0.1:8000/api/tickets/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          evenement: evenement.id,
          type_ticket: 'standard',
          nom_ticket: 'Billet standard',
          prix: evenement.prix || 0,
          statut: 'reserve'
        })
      });
      
      if (response.status === 201) {
        alert('Réservation effectuée avec succès !');
        navigate('/tickets');
      } else {
        const data = await response.json();
        alert('Erreur lors de la réservation');
        console.error(data);
      }
    } catch (err) {
      alert('Erreur lors de la réservation');
      console.error(err);
    }
  };

  if (loading) return <div className="text-center py-8">Chargement...</div>;
  if (error) return <div className="text-center py-8 text-red-500">{error}</div>;
  if (!evenement) return <div className="text-center py-8">Événement non trouvé</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden">
        {evenement.image && (
          <img 
            src={`http://127.0.0.1:8000${evenement.image}`} 
            alt={evenement.titre}
            className="w-full h-64 object-cover"
          />
        )}
        
        <div className="p-6">
          <h1 className="text-3xl font-bold mb-4">{evenement.titre}</h1>
          
          <div className="mb-6">
            <span className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
              {evenement.type_event}
            </span>
          </div>
          
          <div className="prose max-w-none mb-6">
            <p>{evenement.description}</p>
          </div>
          
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div>
              <h3 className="font-semibold text-gray-600">Début</h3>
              <p>{new Date(evenement.date_debut).toLocaleString()}</p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-600">Fin</h3>
              <p>{new Date(evenement.date_fin).toLocaleString()}</p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-600">Lieu</h3>
              <p>{evenement.lieu}, {evenement.ville}</p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-600">Places restantes</h3>
              <p>{evenement.places_restantes} / {evenement.capacite}</p>
            </div>
          </div>
          
          <div className="border-t pt-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold">Tarification</h3>
                <p className="text-2xl font-bold text-blue-600">
                  {evenement.est_gratuit ? 'Gratuit' : `${evenement.prix} FCFA`}
                </p>
              </div>
              
              {user && (
                <button
                  onClick={evenement.est_gratuit ? handleReservation : handlePayment}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition duration-200"
                >
                  {evenement.est_gratuit ? 'Réserver gratuitement' : `Payer ${evenement.prix} FCFA`}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EvenementDetailPage;