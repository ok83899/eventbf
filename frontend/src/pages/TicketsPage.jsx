import { useEffect, useState } from 'react';
import { getTickets } from '../services/api';
import Navbar from '../components/Navbar';

export default function TicketsPage() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getTickets()
      .then((res) => setTickets(res.data.results ?? res.data))
      .catch(() => setError('Impossible de charger vos tickets.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(180deg, #05040b 0%, #09080b 100%)', color: 'white', fontFamily: 'system-ui, sans-serif' }}>
      <Navbar />
      <div style={{ maxWidth: 1080, margin: '0 auto', padding: '24px 0' }}>
        <h1 style={{ marginBottom: 14, fontSize: 32 }}>Mes tickets</h1>
        <p style={{ color: '#9CA3AF', marginBottom: 28 }}>Retrouvez vos réservations et vos billets confirmés.</p>

        {loading ? (
          <div style={{ padding: 40, color: '#9CA3AF' }}>Chargement...</div>
        ) : error ? (
          <div style={{ padding: 40, color: '#FCA5A5' }}>{error}</div>
        ) : tickets.length === 0 ? (
          <div style={{ padding: 40, color: '#9CA3AF' }}>Aucun ticket pour le moment.</div>
        ) : (
          <div style={{ display: 'grid', gap: 22 }}>
            {tickets.map((ticket) => (
              <div
                key={ticket.id}
                style={{
                  background: '#0f1221',
                  borderRadius: 28,
                  overflow: 'hidden',
                  border: '1px solid rgba(255,255,255,0.14)',
                  boxShadow: '0 24px 60px rgba(0,0,0,0.35)',
                }}
              >
                <div style={{ display: 'grid', gridTemplateColumns: '1.7fr 1fr', minHeight: 220 }}>
                  <div style={{ padding: 28, display: 'grid', gap: 18 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
                      <div>
                        <div style={{ color: '#9CA3AF', fontSize: 12, textTransform: 'uppercase', letterSpacing: 1.5 }}>Numéro du billet</div>
                        <div style={{ fontSize: 22, fontWeight: 900, letterSpacing: 1.2 }}>{ticket.num_ticket}</div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ color: '#9CA3AF', fontSize: 12, textTransform: 'uppercase', letterSpacing: 1.5 }}>Statut</div>
                        <div style={{ fontWeight: 800, fontSize: 16, color: ticket.statut === 'paye' ? '#34D399' : '#FBBF24' }}>{ticket.statut}</div>
                      </div>
                    </div>

                    <div style={{ display: 'grid', gap: 6 }}>
                      <div style={{ color: '#9CA3AF', fontSize: 12, textTransform: 'uppercase', letterSpacing: 1.5 }}>Événement</div>
                      <div style={{ fontSize: 24, fontWeight: 900, color: 'white' }}>{ticket.evenement.titre}</div>
                      <div style={{ color: '#D1D5DB', fontSize: 14 }}>{ticket.evenement.lieu}, {ticket.evenement.ville}</div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                      <div style={{ background: 'rgba(255,255,255,0.04)', borderRadius: 20, padding: '14px 18px' }}>
                        <div style={{ color: '#9CA3AF', fontSize: 11, textTransform: 'uppercase', letterSpacing: 1.4 }}>Type</div>
                        <div style={{ color: 'white', fontWeight: 800, marginTop: 6 }}>{ticket.type_ticket}</div>
                      </div>
                      <div style={{ background: 'rgba(255,255,255,0.04)', borderRadius: 20, padding: '14px 18px' }}>
                        <div style={{ color: '#9CA3AF', fontSize: 11, textTransform: 'uppercase', letterSpacing: 1.4 }}>Prix</div>
                        <div style={{ color: 'white', fontWeight: 800, marginTop: 6 }}>{ticket.prix} FCFA</div>
                      </div>
                    </div>

                    <div style={{ display: 'grid', gap: 10 }}>
                      <div style={{ color: '#9CA3AF', fontSize: 12, textTransform: 'uppercase', letterSpacing: 1.5 }}>Détails</div>
                      <div style={{ display: 'grid', gap: 10, gridTemplateColumns: '1fr 1fr' }}>
                        <div style={{ background: 'rgba(255,255,255,0.04)', borderRadius: 16, padding: 14 }}>
                          <div style={{ color: '#9CA3AF', fontSize: 11 }}>Validité</div>
                          <div style={{ color: 'white', fontWeight: 700, marginTop: 6 }}>{new Date(ticket.evenement.date_debut).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}</div>
                        </div>
                        <div style={{ background: 'rgba(255,255,255,0.04)', borderRadius: 16, padding: 14 }}>
                          <div style={{ color: '#9CA3AF', fontSize: 11 }}>Heure</div>
                          <div style={{ color: 'white', fontWeight: 700, marginTop: 6 }}>{new Date(ticket.evenement.date_debut).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div
                    style={{
                      padding: '28px 24px',
                      background: 'linear-gradient(180deg, rgba(245,166,35,0.13) 0%, rgba(245,166,35,0.05) 100%)',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                    }}
                  >
                    <div>
                      <div style={{ color: '#9CA3AF', fontSize: 12, textTransform: 'uppercase', letterSpacing: 1.4, marginBottom: 12 }}>Billet</div>
                      <div style={{ background: 'rgba(255,255,255,0.14)', borderRadius: 18, padding: '18px 16px', display: 'grid', gap: 8 }}>
                        <div style={{ color: '#0D0D1A', fontWeight: 900, fontSize: 14 }}>ACCÈS VIP</div>
                        <div style={{ color: '#111827', fontSize: 11 }}>Zone d'embarquement : événement</div>
                      </div>
                    </div>

                    <div style={{ display: 'grid', gap: 10, marginTop: 24 }}>
                      <div style={{ height: 96, background: 'repeating-linear-gradient(90deg, #11111a 0, #11111a 6px, rgba(0,0,0,0) 6px, rgba(0,0,0,0) 8px)', borderRadius: 12 }} />
                      <div style={{ display: 'grid', gap: 6 }}>
                        <div style={{ color: '#9CA3AF', fontSize: 11, letterSpacing: 1.5, textTransform: 'uppercase' }}>Code de validation</div>
                        <div style={{ color: '#111827', background: 'white', padding: '12px 14px', borderRadius: 14, fontWeight: 900, letterSpacing: 2, textAlign: 'center' }}>{ticket.num_ticket.slice(-8).toUpperCase()}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
