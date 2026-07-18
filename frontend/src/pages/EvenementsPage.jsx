import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getEvenements } from '../services/api';
import Navbar from '../components/Navbar';

const COULEURS_TYPE = {
  atelier:    { bg: '#EDE9FE', text: '#5B21B6', label: 'Atelier' },
  conference: { bg: '#DBEAFE', text: '#1D4ED8', label: 'Conférence' },
  culture:    { bg: '#FEF3C7', text: '#B45309', label: 'Culture' },
  sport:      { bg: '#D1FAE5', text: '#065F46', label: 'Sport' },
  musique:    { bg: '#FCE7F3', text: '#9D174D', label: 'Musique' },
};

function Badge({ type }) {
  const c = COULEURS_TYPE[type] || { bg: '#F3F4F6', text: '#374151', label: type };
  return (
    <span
      style={{
        background: c.bg,
        color: c.text,
        padding: '3px 10px',
        borderRadius: 20,
        fontSize: 12,
        fontWeight: 600,
      }}
    >
      {c.label}
    </span>
  );
}

function CarteEvenement({ ev, onVoirDetail }) {
  const dateDebut = new Date(ev.date_debut).toLocaleDateString('fr-FR', {
    day: 'numeric', month: 'long', year: 'numeric',
  });
  const heure = new Date(ev.date_debut).toLocaleTimeString('fr-FR', {
    hour: '2-digit', minute: '2-digit',
  });

  return (
    <div
      style={{
        background: '#11111a',
        borderRadius: 16,
        overflow: 'hidden',
        boxShadow: '0 14px 32px rgba(0,0,0,0.32)',
        transition: 'transform 0.2s, box-shadow 0.2s',
        cursor: 'pointer',
        border: '1px solid rgba(148,163,184,0.08)',
      }}
      onClick={() => onVoirDetail(ev.id)}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.boxShadow = '0 20px 42px rgba(124,58,237,0.22)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 14px 32px rgba(0,0,0,0.32)';
      }}
    >
      {/* Bannière couleur */}
      <div
        style={{
          height: 8,
          background: '#7C3AED',
        }}
      />

      <div style={{ padding: '18px 20px' }}>
        <div className="d-flex justify-content-between align-items-start mb-2">
          <Badge type={ev.type_event} />
          <span
            style={{
              fontSize: 13,
              fontWeight: 700,
              color: ev.est_gratuit ? '#34D399' : '#FBBF24',
            }}
          >
            {ev.est_gratuit ? 'Gratuit' : `${ev.prix ?? '—'} FCFA`}
          </span>
        </div>

        <h5
          style={{
            fontWeight: 700,
            color: 'white',
            marginBottom: 6,
            fontSize: 16,
            lineHeight: 1.3,
          }}
        >
          {ev.titre}
        </h5>

        <p
          style={{
            color: '#9CA3AF',
            fontSize: 13,
            marginBottom: 12,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {ev.description}
        </p>

        <div style={{ borderTop: '1px solid #F3F4F6', paddingTop: 12 }}>
          <div className="d-flex gap-3">
            <span style={{ fontSize: 12, color: '#6B7280' }}>
              📅 {dateDebut} à {heure}
            </span>
          </div>
          <div className="d-flex justify-content-between align-items-center mt-1">
            <span style={{ fontSize: 12, color: '#6B7280' }}>
              📍 {ev.lieu}, {ev.ville}
            </span>
            <span style={{ fontSize: 12, color: '#7C3AED', fontWeight: 600 }}>
              {ev.places_restantes} places
            </span>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onVoirDetail(ev.id);
            }}
            style={{
              marginTop: 12,
              width: '100%',
              background: '#7C3AED',
              color: 'white',
              border: 'none',
              borderRadius: 12,
              padding: '12px 14px',
              fontWeight: 700,
              cursor: 'pointer',
              boxShadow: '0 10px 20px rgba(124,58,237,0.18)',
            }}
          >
            Voir l'événement →
          </button>
        </div>
      </div>
    </div>
  );
}

export default function EvenementsPage() {
  const [evenements, setEvenements] = useState([]);
  const [loading, setLoading]       = useState(true);
  const [erreur, setErreur]         = useState('');
  const [filtre, setFiltre]         = useState('tous');
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const isOrganisateur = user.role === 'organisateur' || user.role === 'admin';

  useEffect(() => {
    getEvenements()
      .then((res) => setEvenements(res.data.results ?? res.data))
      .catch(() => setErreur('Impossible de charger les événements.'))
      .finally(() => setLoading(false));
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
  };

  const types = ['tous', 'atelier', 'conference', 'culture', 'sport', 'musique'];

  const filtres = filtre === 'tous'
    ? evenements
    : evenements.filter((e) => e.type_event === filtre);

  return (
    <div style={{ minHeight: '100vh', background: '#09080b', fontFamily: 'system-ui, sans-serif', color: 'white' }}>
      <Navbar />
      <main style={{ maxWidth: 1180, margin: '0 auto', padding: '36px 24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16, marginBottom: 32 }}>
          <div>
            <p style={{ margin: 0, color: '#7C3AED', fontSize: 12, letterSpacing: 1.5, textTransform: 'uppercase', fontWeight: 700 }}>Explorer</p>
            <h1 style={{ margin: '10px 0 0', fontSize: 34, fontWeight: 900, color: 'white' }}>Tous les événements</h1>
            <p style={{ margin: '10px 0 0', color: '#9CA3AF', maxWidth: 640, lineHeight: 1.7 }}>Parcourez les événements disponibles et rejoignez ceux qui correspondent à vos intérêts.</p>
          </div>
          {isOrganisateur && (
            <button
              onClick={() => navigate('/create-evenement')}
              style={{ background: '#7C3AED', color: 'white', border: 'none', borderRadius: 16, padding: '14px 24px', fontWeight: 700, cursor: 'pointer' }}
            >
              Créer un événement
            </button>
          )}
        </div>

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 28 }}>
          {types.map((t) => (
            <button
              key={t}
              onClick={() => setFiltre(t)}
              style={{
                padding: '10px 18px',
                borderRadius: 999,
                border: filtre === t ? 'none' : '1px solid rgba(148,163,184,0.35)',
                background: filtre === t ? '#7C3AED' : 'rgba(255,255,255,0.05)',
                color: filtre === t ? 'white' : '#E5E7EB',
                fontWeight: filtre === t ? 700 : 500,
                cursor: 'pointer',
              }}
            >
              {t === 'tous' ? 'Tous' : COULEURS_TYPE[t]?.label ?? t}
            </button>
          ))}
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', color: '#64748B', padding: 80 }}>Chargement des événements...</div>
        ) : erreur ? (
          <div style={{ textAlign: 'center', color: '#B91C1C', padding: 80 }}>{erreur}</div>
        ) : filtres.length === 0 ? (
          <div style={{ textAlign: 'center', color: '#475569', padding: 80 }}>Aucun événement disponible pour cette catégorie.</div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 24 }}>
            {filtres.map((ev) => (
              <CarteEvenement key={ev.id} ev={ev} onVoirDetail={(id) => navigate(`/evenements/${id}`)} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
