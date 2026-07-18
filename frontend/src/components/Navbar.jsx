import { useLocation, useNavigate } from 'react-router-dom';
import PageIcon from './PageIcon';

const ITEMS = [
  { label: 'Accueil', path: '/', page: 'home' },
  { label: 'Événements', path: '/evenements', page: 'events' },
  { label: 'Mon profil', path: '/profile', page: 'home' },
  { label: 'Tickets', path: '/tickets', page: 'events' },
  { label: 'Inscriptions', path: '/inscriptions', page: 'events' },
  { label: 'Créer', path: '/create-evenement', page: 'sparkles' },
];

export default function Navbar({ showAuthButtons = false }) {
  const navigate = useNavigate();
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const isOrganisateur = user.role === 'organisateur' || user.role === 'admin';
  const visibleItems = ITEMS.filter((item) => item.path !== '/create-evenement' || isOrganisateur);

  return (
    <nav style={{ background: '#ffffff', padding: '0 40px', height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 100 }}>
      <span style={{ fontWeight: 800, fontSize: 22, color: '#16232a', cursor: 'pointer' }} onClick={() => navigate('/')}>EventBF</span>
      <div style={{ display: 'flex', gap: 18, alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: 18, flexWrap: 'wrap' }}>
          {visibleItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  background: 'transparent',
                  border: 'none',
                  color: isActive ? '#0D0D1A' : '#6B7280',
                  fontSize: 14,
                  cursor: 'pointer',
                  fontWeight: isActive ? 700 : 500,
                  padding: '8px 6px',
                }}
              >
                <PageIcon page={item.page} size={16} color={isActive ? '#0D0D1A' : '#6B7280'} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
        {showAuthButtons && (
          <>
            <button onClick={() => navigate('/login')} style={{ background: 'transparent', color: '#0D0D1A', border: '1px solid #0D0D1A', borderRadius: 8, padding: '10px 20px', cursor: 'pointer' }}>
              Connexion
            </button>
            <button onClick={() => navigate('/register')} style={{ background: '#0D0D1A', color: 'white', border: 'none', borderRadius: 8, padding: '10px 20px', cursor: 'pointer' }}>
              Inscription
            </button>
          </>
        )}
      </div>
    </nav>
  );
}
