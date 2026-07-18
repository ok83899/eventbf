import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../services/api';
import Navbar from '../components/Navbar';

export default function LoginPage() {
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [error, setError]       = useState('');
  const [loading, setLoading]   = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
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
    } catch {
      setError('Email ou mot de passe incorrect.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: '#0D0D1A', display: 'flex', flexDirection: 'column' }}>
      <Navbar showAuthButtons />

      {/* Login centré */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
        <div style={{ background: '#1A1A2E', borderRadius: 16, padding: '48px 40px', width: '100%', maxWidth: 440, boxShadow: '0 24px 64px rgba(0,0,0,0.5)' }}>
          <div style={{ textAlign: 'center', marginBottom: 32 }}>
            <span style={{ fontWeight: 800, fontSize: 28, color: 'white', letterSpacing: -0.5 }}>EventBF</span>
            <p style={{ color: '#9CA3AF', fontSize: 14, marginTop: 8 }}>
              Connectez-vous pour accéder à la plateforme
            </p>
          </div>

          {error && (
            <div style={{ background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.3)', color: '#FCA5A5', borderRadius: 8, padding: '10px 14px', marginBottom: 20, fontSize: 14, textAlign: 'center' }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', color: '#D1D5DB', fontSize: 13, fontWeight: 600, marginBottom: 6 }}>
                Adresse email
              </label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="vous@exemple.com"
                required
                style={{ width: '100%', background: '#0D0D1A', border: '1px solid #374151', borderRadius: 8, padding: '12px 14px', color: 'white', fontSize: 14, outline: 'none', boxSizing: 'border-box' }}
              />
            </div>

            <div style={{ marginBottom: 28 }}>
              <label style={{ display: 'block', color: '#D1D5DB', fontSize: 13, fontWeight: 600, marginBottom: 6 }}>
                Mot de passe
              </label>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                style={{ width: '100%', background: '#0D0D1A', border: '1px solid #374151', borderRadius: 8, padding: '12px 14px', color: 'white', fontSize: 14, outline: 'none', boxSizing: 'border-box' }}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{ width: '100%', background: '#F5A623', color: '#0D0D1A', border: 'none', borderRadius: 8, padding: '13px', fontWeight: 700, fontSize: 15, cursor: 'pointer' }}
            >
              {loading ? 'Connexion...' : 'Se connecter'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
