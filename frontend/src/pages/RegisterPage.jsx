import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { register, login } from '../services/api';
import Navbar from '../components/Navbar';
import PageIcon from '../components/PageIcon';

export default function RegisterPage() {
  const [email, setEmail] = useState('');
  const [prenom, setPrenom] = useState('');
  const [nom, setNom] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('participant');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await register({ email, nom, prenom, password, role });
      const res = await login(email, password);
      let accessToken = res.data?.access;
      if (!accessToken) {
        throw new Error('Jeton d’accès manquant.');
      }
      accessToken = accessToken.toString().trim();
      if (accessToken.toLowerCase().startsWith('bearer ')) {
        accessToken = accessToken.slice(7).trim();
      }
      localStorage.setItem('access_token', accessToken);
      localStorage.setItem('refresh_token', res.data.refresh || '');
      localStorage.setItem('user', JSON.stringify(res.data.user));
      navigate('/');
    } catch (err) {
      setError('Impossible de créer le compte. Vérifiez les informations.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: '#0D0D1A', display: 'flex', flexDirection: 'column' }}>
      <Navbar showAuthButtons />

      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
        <div style={{ width: '100%', maxWidth: 520, background: '#12122A', borderRadius: 20, padding: '48px 42px', boxShadow: '0 20px 60px rgba(0,0,0,0.45)' }}>
          <div style={{ marginBottom: 24, textAlign: 'center' }}>
            <PageIcon page="home" size={40} color="#F5A623" />
            <h1 style={{ color: 'white', fontSize: 32, margin: '18px 0 8px', fontWeight: 900 }}>Inscription</h1>
            <p style={{ color: '#9CA3AF', margin: 0 }}>Créez un compte pour rejoindre EventBF.</p>
          </div>

          {error && (
            <div style={{ marginBottom: 18, padding: '12px 14px', borderRadius: 12, background: 'rgba(239,68,68,0.16)', color: '#FCA5A5' }}>{error}</div>
          )}

          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gap: 16 }}>
              <label style={{ color: '#D1D5DB', fontSize: 13 }}>Prénom</label>
              <input
                value={prenom}
                onChange={(e) => setPrenom(e.target.value)}
                required
                placeholder="Prénom"
                style={{ width: '100%', padding: '12px 14px', borderRadius: 12, border: '1px solid #374151', background: '#0D0D1A', color: 'white' }}
              />

              <label style={{ color: '#D1D5DB', fontSize: 13 }}>Nom</label>
              <input
                value={nom}
                onChange={(e) => setNom(e.target.value)}
                required
                placeholder="Nom"
                style={{ width: '100%', padding: '12px 14px', borderRadius: 12, border: '1px solid #374151', background: '#0D0D1A', color: 'white' }}
              />

              <label style={{ color: '#D1D5DB', fontSize: 13 }}>Email</label>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                required
                placeholder="vous@exemple.com"
                style={{ width: '100%', padding: '12px 14px', borderRadius: 12, border: '1px solid #374151', background: '#0D0D1A', color: 'white' }}
              />

              <label style={{ color: '#D1D5DB', fontSize: 13 }}>Mot de passe</label>
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type="password"
                required
                placeholder="••••••••"
                style={{ width: '100%', padding: '12px 14px', borderRadius: 12, border: '1px solid #374151', background: '#0D0D1A', color: 'white' }}
              />

              <label style={{ color: '#D1D5DB', fontSize: 13 }}>Rôle</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                style={{ width: '100%', padding: '12px 14px', borderRadius: 12, border: '1px solid #374151', background: '#0D0D1A', color: 'white' }}
              >
                <option value="participant">Participant</option>
                <option value="organisateur">Organisateur</option>
              </select>

              <button
                type="submit"
                disabled={loading}
                style={{ width: '100%', background: '#F5A623', color: '#0D0D1A', border: 'none', borderRadius: 12, padding: '14px', cursor: 'pointer', fontWeight: 700 }}
              >
                {loading ? 'Création en cours...' : 'Créer mon compte'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
