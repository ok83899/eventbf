import { useEffect, useState } from 'react';
import { getInscriptions } from '../services/api';
import Navbar from '../components/Navbar';

export default function InscriptionsPage() {
  const [inscriptions, setInscriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getInscriptions()
      .then((res) => setInscriptions(res.data.results ?? res.data))
      .catch(() => setError('Impossible de charger vos inscriptions.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div style={{ minHeight: '100vh', background: '#09080b', padding: 24, color: 'white', fontFamily: 'system-ui, sans-serif' }}>
      <Navbar />
      <div style={{ maxWidth: 1080, margin: '0 auto' }}>
        <h1 style={{ marginBottom: 14, fontSize: 32 }}>Mes inscriptions</h1>
        <p style={{ color: '#9CA3AF', marginBottom: 28 }}>Suivez les événements auxquels vous êtes inscrit.</p>

        {loading ? (
          <div style={{ padding: 40, color: '#9CA3AF' }}>Chargement...</div>
        ) : error ? (
          <div style={{ padding: 40, color: '#FCA5A5' }}>{error}</div>
        ) : inscriptions.length === 0 ? (
          <div style={{ padding: 40, color: '#9CA3AF' }}>Aucune inscription pour le moment.</div>
        ) : (
          <div style={{ display: 'grid', gap: 18 }}>
            {inscriptions.map((inscription) => (
              <div key={inscription.id} style={{ background: '#11111a', borderRadius: 20, padding: 24, border: '1px solid #22222f' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
                  <div>
                    <div style={{ color: '#9CA3AF', fontSize: 12 }}>Événement</div>
                    <div style={{ fontWeight: 800, fontSize: 20 }}>{inscription.evenement.titre}</div>
                    <div style={{ color: '#9CA3AF' }}>{inscription.evenement.lieu}, {inscription.evenement.ville}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ color: '#9CA3AF', fontSize: 12 }}>Statut</div>
                    <div style={{ fontWeight: 700, color: inscription.statut === 'confirme' ? '#34D399' : '#FBBF24' }}>{inscription.statut}</div>
                  </div>
                </div>
                <div style={{ marginTop: 16, color: '#9CA3AF' }}>Inscrit le : {new Date(inscription.inscrit_le).toLocaleString('fr-FR')}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
