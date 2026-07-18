import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { getEvenements } from '../services/api';
import Navbar from '../components/Navbar';

// 1. Données de base pour les catégories d'événements.
const TYPE_LABELS = {
  atelier: 'Atelier',
  conference: 'Conférence',
  culture: 'Culture',
  sport: 'Sport',
  musique: 'Musique',
};

// 2. Couleurs associées à chaque type pour garder une cohérence visuelle.
const TYPE_COLORS = {
  atelier: '#7C3AED',
  conference: '#2563EB',
  culture: '#febd09',
  sport: '#6a9605',
  musique: '#db3c27',
};

// 3. Emojis de secours si aucune image n'est disponible.
const TYPE_EMOJIS = {
  atelier: '🎓',
  conference: '🎤',
  culture: '🎨',
  sport: '⚽',
  musique: '🎵',
};

const IMAGE_BASE = 'http://127.0.0.1:8000';

// 4. Fonction utilitaire pour formater proprement les dates.
function formatDate(dateStr) {
  const d = new Date(dateStr);
  return {
    date: d.getDate(),
    mois: d.toLocaleDateString('fr-FR', { month: 'short' }).toUpperCase(),
    annee: d.getFullYear(),
    heure: d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
    complet: d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }),
  };
}

// 5. Composant d'image d'événement avec fallback visuel.
function ImageEvenement({ ev, height = 180, style = {} }) {
  const couleur = TYPE_COLORS[ev.type_event] || '#7C3AED';
  const emoji = TYPE_EMOJIS[ev.type_event] || '✨';
  const [imgError, setImgError] = useState(false);

  if (ev.image && !imgError) {
    const src = ev.image.startsWith('http') ? ev.image : `${IMAGE_BASE}${ev.image}`;
    return (
      <div style={{ height, overflow: 'hidden', ...style }}>
        <img
          src={src}
          alt={ev.titre}
          onError={() => setImgError(true)}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>
    );
  }

  return (
    <div style={{ height, background: `linear-gradient(135deg, ${couleur}99, #0D0D1A)`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...style }}>
      <span style={{ fontSize: 56 }}>{emoji}</span>
    </div>
  );
}

// 6. Carte d'événement réutilisable dans la grille.
function CarteEvenement({ ev, onVoirDetail }) {
  const d = formatDate(ev.date_debut);
  const couleur = TYPE_COLORS[ev.type_event] || '#7C3AED';

  return (
    <div
      style={{
        background: '#1f1e1e',
        borderRadius: 16,
        overflow: 'hidden',
        cursor: 'pointer',
        transition: 'transform 0.2s, box-shadow 0.2s',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '0 8px 24px rgba(0,0,0,0.18)',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.boxShadow = '0 16px 30px rgba(0,0,0,0.28)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.18)';
      }}
    >
      <div style={{ position: 'relative' }}>
        <ImageEvenement ev={ev} height={180} />
        <span style={{ position: 'absolute', top: 12, left: 12, background: couleur, color: 'white', fontSize: 11, fontWeight: 700, padding: '3px 10px', borderRadius: 20 }}>
          {TYPE_LABELS[ev.type_event] || ev.type_event}
        </span>
        <span style={{ position: 'absolute', top: 12, right: 12, background: ev.est_gratuit ? '#059669' : '#febd09', color: ev.est_gratuit ? 'white' : '#0D0D1A', fontSize: 11, fontWeight: 700, padding: '3px 10px', borderRadius: 20 }}>
          {ev.est_gratuit ? 'Gratuit' : 'Payant'}
        </span>
      </div>

      <div style={{ padding: '16px 18px', flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <h3 style={{ color: 'white', fontSize: 15, fontWeight: 700, margin: 0, lineHeight: 1.3 }}>{ev.titre}</h3>
        <p style={{ color: '#9CA3AF', fontSize: 12, margin: 0, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{ev.description}</p>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 'auto', paddingTop: 12, borderTop: '1px solid #374151' }}>
          <div style={{ background: '#0D0D1A', borderRadius: 8, padding: '6px 10px', textAlign: 'center', minWidth: 52 }}>
            <div style={{ color: '#febd09', fontSize: 10, fontWeight: 700 }}>{d.mois}</div>
            <div style={{ color: 'white', fontSize: 18, fontWeight: 800, lineHeight: 1 }}>{d.date}</div>
            <div style={{ color: '#9CA3AF', fontSize: 9 }}>{d.annee}</div>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ color: '#D1D5DB', fontSize: 12, fontWeight: 600 }}>{d.heure}</div>
            <div style={{ color: '#9CA3AF', fontSize: 11 }}>{ev.lieu}</div>
            <div style={{ color: '#6B7280', fontSize: 11 }}>{ev.ville}</div>
          </div>
          <div style={{ color: '#febd09', fontSize: 11, fontWeight: 600 }}>{ev.places_restantes} places</div>
        </div>
      </div>

      <button
        onClick={() => onVoirDetail(ev.id)}
        style={{ margin: '0 18px 16px', background: '#febd09', color: '#0D0D1A', border: 'none', borderRadius: 8, padding: '10px', fontWeight: 700, fontSize: 13, cursor: 'pointer' }}
      >
        Voir l'événement →
      </button>
    </div>
  );
}

export default function AccueilPage() {
  // 7. États principaux de la page.
  const [evenements, setEvenements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filtre, setFiltre] = useState('tous');
  const navigate = useNavigate();
  const location = useLocation();

  // 8. Données utilisateur stockées localement.
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const isLoggedIn = !!localStorage.getItem('access_token');

  // 9. Chargement initial des événements depuis l'API.
  useEffect(() => {
    getEvenements()
      .then((res) => setEvenements(res.data.results ?? res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  // 10. Déconnexion simple.
  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  // 11. Sélection des événements à afficher.
  const evenementHero = evenements[0];
  const autresEvenements = evenements.slice(1);
  const filtres = filtre === 'tous' ? autresEvenements : autresEvenements.filter((e) => e.type_event === filtre);

  return (
    <div style={{ minHeight: '100vh', background: '#09080b', fontFamily: 'system-ui, sans-serif' }}>

      <Navbar />

      {/* 13. HERO : présentation de l'événement phare. */}
      {evenementHero && (
        <section style={{ maxWidth: 1280, margin: '0 auto', padding: '32px 24px 0', maxHeight: 620, overflowY: 'auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 0.7fr', gap: 24, minHeight: 480 }}>
            <div style={{ position: 'relative', overflow: 'hidden', borderRadius: 24 }}>
              <ImageEvenement ev={evenementHero} height={480} style={{ borderRadius: 24 }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(0,0,0,0.78) 0%, transparent 100%)', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '40px 48px' }}>
                <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 12, letterSpacing: 3, textTransform: 'uppercase', marginBottom: 10 }}>Événement vedette</div>
                <h1 style={{ color: 'white', fontSize: 42, fontWeight: 900, lineHeight: 1.1, margin: '0 0 16px', maxWidth: 540 }}>{evenementHero.titre}</h1>

                <div style={{ display: 'flex', alignItems: 'flex-end', gap: 20 }}>
                  <div style={{ textAlign: 'center', background: 'rgba(0,0,0,0.62)', borderRadius: 12, padding: '10px 18px', backdropFilter: 'blur(6px)' }}>
                    <div style={{ color: '#febd09', fontSize: 15, fontWeight: 900, letterSpacing: 2 }}>{formatDate(evenementHero.date_debut).mois}</div>
                    <div style={{ color: 'white', fontSize: 52, fontWeight: 900, lineHeight: 1 }}>{formatDate(evenementHero.date_debut).date}</div>
                    <div style={{ color: '#9CA3AF', fontSize: 11 }}>{formatDate(evenementHero.date_debut).annee}</div>
                  </div>
                  <div>
                    <div style={{ color: 'white', fontWeight: 700, fontSize: 15 }}>{evenementHero.lieu}</div>
                    <div style={{ color: '#ffffff', fontSize: 15, fontWeight: 900, marginTop: 4 }}>{evenementHero.ville}</div>
                    <div style={{ color: '#febd09', fontSize: 13, marginTop: 4 }}>{formatDate(evenementHero.date_debut).heure}</div>
                  </div>
                </div>
              </div>
            </div>

            <div style={{ background: '#1f1e1e', borderRadius: 24, padding: '36px 32px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <div style={{ color: '#febd09', fontSize: 12, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 16 }}>À l'affiche</div>
              <h2 style={{ color: 'white', fontSize: 26, fontWeight: 800, lineHeight: 1.2, margin: '0 0 12px' }}>{evenementHero.titre}</h2>
              <p style={{ color: '#9CA3AF', fontSize: 14, lineHeight: 1.6, marginBottom: 20 }}>{evenementHero.description}</p>
              <div style={{ color: '#D1D5DB', fontSize: 14, marginBottom: 6 }}>{evenementHero.lieu}, {evenementHero.ville}</div>
              <div style={{ color: '#D1D5DB', fontSize: 14, marginBottom: 28 }}>{evenementHero.places_restantes} places disponibles</div>
              <button
                onClick={() => navigate(`/evenements/${evenementHero.id}`)}
                style={{ background: '#febd09', color: '#0D0D1A', border: 'none', borderRadius: 10, padding: '14px 28px', fontWeight: 700, fontSize: 15, cursor: 'pointer', alignSelf: 'flex-start' }}
              >
                Voir l'événement →
              </button>
            </div>
          </div>
        </section>
      )}

      <section style={{ maxWidth: 1280, margin: '0 auto', padding: '28px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 16, marginBottom: 30 }}>
          <button
            onClick={() => navigate('/tickets')}
            style={{ background: '#F5A623', color: '#0D0D1A', border: 'none', borderRadius: 16, padding: '16px 20px', fontWeight: 700, cursor: 'pointer' }}
          >
            Mes tickets
          </button>
          <button
            onClick={() => navigate('/inscriptions')}
            style={{ background: '#111827', color: 'white', border: '1px solid #374151', borderRadius: 16, padding: '16px 20px', fontWeight: 700, cursor: 'pointer' }}
          >
            Mes inscriptions
          </button>
          <button
            onClick={() => navigate('/evenements')}
            style={{ background: '#EDE9FE', color: '#5B21B6', border: 'none', borderRadius: 16, padding: '16px 20px', fontWeight: 700, cursor: 'pointer' }}
          >
            Tous les événements
          </button>
          <button
            onClick={() => navigate('/create-evenement')}
            style={{ background: '#0D0D1A', color: 'white', border: 'none', borderRadius: 16, padding: '16px 20px', fontWeight: 700, cursor: 'pointer' }}
          >
            Créer un événement
          </button>
        </div>
      </section>

      {/* 14. SECTION ÉVÉNEMENTS : filtres et grille. */}
      <section style={{ maxWidth: 1280, margin: '0 auto', padding: '56px 24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 22, flexWrap: 'wrap', gap: 12 }}>
          <div>
            <p style={{ color: '#febd09', fontSize: 12, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', margin: 0 }}>Découvrez</p>
            <h2 style={{ color: 'white', fontSize: 32, fontWeight: 800, margin: '4px 0 0' }}>À ne pas manquer</h2>
          </div>
          <button onClick={() => navigate('/evenements')} style={{ color: '#febd09', fontWeight: 700, background: 'transparent', border: 'none', cursor: 'pointer', padding: 0 }}>Voir tous les événements</button>
        </div>

        <div style={{ display: 'flex', gap: 10, marginBottom: 32, flexWrap: 'wrap' }}>
          {['tous', 'atelier', 'conference', 'culture', 'sport', 'musique'].map((t) => (
            <button
              key={t}
              onClick={() => setFiltre(t)}
              style={{ padding: '7px 18px', borderRadius: 24, border: filtre === t ? 'none' : '1px solid #374151', background: filtre === t ? '#F5A623' : 'transparent', color: filtre === t ? '#0D0D1A' : '#9CA3AF', fontWeight: filtre === t ? 700 : 500, fontSize: 13, cursor: 'pointer' }}
            >
              {t === 'tous' ? 'Tous' : TYPE_LABELS[t]}
            </button>
          ))}
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', color: '#9CA3AF', padding: 80 }}>Chargement...</div>
        ) : filtres.length === 0 ? (
          <div style={{ textAlign: 'center', color: '#9CA3AF', padding: 80 }}>Aucun événement.</div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 24 }}>
            {filtres.map((ev) => (
              <CarteEvenement key={ev.id} ev={ev} onVoirDetail={(id) => navigate(`/evenements/${id}`)} />
            ))}
          </div>
        )}
      </section>

      {/* 15. SECTION ORGANISATEURS : appel à l'action pour les organisateurs. */}
      <section style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px 64px' }}>
        <div style={{ background: 'linear-gradient(135deg, #F5A623 0%, #f8c94f 100%)', borderRadius: 24, padding: '40px 36px', display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: 24, alignItems: 'center' }}>
          <div>
            <p style={{ margin: 0, fontSize: 12, fontWeight: 800, letterSpacing: 2, textTransform: 'uppercase', color: '#0D0D1A' }}>Pour les organisateurs</p>
            <h3 style={{ margin: '8px 0 12px', fontSize: 28, fontWeight: 800, color: '#0D0D1A' }}>Lancez votre événement en quelques minutes</h3>
            <p style={{ margin: 0, color: '#2f2410', lineHeight: 1.7 }}>Centralisez vos billetteries, gérez les inscriptions et faites vivre votre communauté autour d’événements mémorables.</p>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.25)', borderRadius: 18, padding: 20 }}>
            <div style={{ fontWeight: 700, marginBottom: 10 }}>Pourquoi choisir EventBF ?</div>
            <ul style={{ margin: 0, paddingLeft: 18, color: '#0D0D1A', lineHeight: 1.8 }}>
              <li>Création rapide d’événements</li>
              <li>Gestion simple des inscriptions</li>
              <li>Visibilité accrue auprès de votre audience</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 16. FOOTER : bas de page. */}
      <footer style={{ background: '#12122A', borderTop: '1px solid #1F2937', padding: '32px 40px', textAlign: 'center' }}>
        <span style={{ fontWeight: 800, fontSize: 18, color: 'white' }}>EventBF</span>
        <p style={{ color: '#6B7280', fontSize: 13, marginTop: 8 }}>© 2026 EventBF — Plateforme de gestion d'événements communautaires · Ouagadougou, Burkina Faso</p>
      </footer>
    </div>
  );
}
