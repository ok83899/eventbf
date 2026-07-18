import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getProfile, updateProfile } from '../services/api';
import Navbar from '../components/Navbar';

export default function ProfilePage() {
  const [user, setUser] = useState(null);
  const [nom, setNom] = useState('');
  const [prenom, setPrenom] = useState('');
  const [telephone, setTelephone] = useState('');
  const [ville, setVille] = useState('');
  const [bio, setBio] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    getProfile()
      .then((res) => {
        setUser(res.data);
        setNom(res.data.nom);
        setPrenom(res.data.prenom);
        setTelephone(res.data.telephone || '');
        setVille(res.data.ville || '');
        setBio(res.data.bio || '');
      })
      .catch(() => setError('Impossible de charger votre profil.'))
      .finally(() => setLoading(false));
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    setMessage('');
    try {
      const res = await updateProfile({ nom, prenom, telephone, ville, bio });
      setUser(res.data);
      setMessage('Profil mis à jour.');
    } catch {
      setError('Échec de la mise à jour.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div style={{ minHeight: '100vh', background: '#09080b', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Chargement du profil...</div>;
  }

  return (
    <div style={{ minHeight: '100vh', background: '#09080b', color: 'white', fontFamily: 'system-ui, sans-serif' }}>
      <Navbar />
      <div style={{ maxWidth: 900, margin: '0 auto', background: '#11111a', borderRadius: 24, padding: 28, boxShadow: '0 20px 60px rgba(0,0,0,0.35)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <div>
            <h1 style={{ margin: 0, fontSize: 32 }}>Mon profil</h1>
            <p style={{ color: '#9CA3AF', margin: '8px 0 0' }}>Gérez vos informations personnelles et vos préférences d'événements.</p>
          </div>
          <button onClick={handleLogout} style={{ borderRadius: 12, border: '1px solid #374151', padding: '10px 18px', background: 'transparent', color: 'white', cursor: 'pointer' }}>Déconnexion</button>
        </div>

        {error && <div style={{ marginBottom: 18, color: '#FCA5A5' }}>{error}</div>}
        {message && <div style={{ marginBottom: 18, color: '#34D399' }}>{message}</div>}

        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 18 }}>
          <div style={{ display: 'grid', gap: 10 }}>
            <label style={{ color: '#9CA3AF' }}>Prénom</label>
            <input value={prenom} onChange={(e) => setPrenom(e.target.value)} required style={{ padding: 12, borderRadius: 14, border: '1px solid #374151', background: '#0D0D1A', color: 'white' }} />
          </div>

          <div style={{ display: 'grid', gap: 10 }}>
            <label style={{ color: '#9CA3AF' }}>Nom</label>
            <input value={nom} onChange={(e) => setNom(e.target.value)} required style={{ padding: 12, borderRadius: 14, border: '1px solid #374151', background: '#0D0D1A', color: 'white' }} />
          </div>

          <div style={{ display: 'grid', gap: 10 }}>
            <label style={{ color: '#9CA3AF' }}>Email</label>
            <input value={user.email} disabled style={{ padding: 12, borderRadius: 14, border: '1px solid #374151', background: '#0D0D1A', color: '#9CA3AF' }} />
          </div>

          <div style={{ display: 'grid', gap: 10 }}>
            <label style={{ color: '#9CA3AF' }}>Téléphone</label>
            <input value={telephone} onChange={(e) => setTelephone(e.target.value)} style={{ padding: 12, borderRadius: 14, border: '1px solid #374151', background: '#0D0D1A', color: 'white' }} />
          </div>

          <div style={{ display: 'grid', gap: 10 }}>
            <label style={{ color: '#9CA3AF' }}>Ville</label>
            <input value={ville} onChange={(e) => setVille(e.target.value)} style={{ padding: 12, borderRadius: 14, border: '1px solid #374151', background: '#0D0D1A', color: 'white' }} />
          </div>

          <div style={{ display: 'grid', gap: 10 }}>
            <label style={{ color: '#9CA3AF' }}>Biographie</label>
            <textarea value={bio} onChange={(e) => setBio(e.target.value)} rows={4} style={{ padding: 12, borderRadius: 14, border: '1px solid #374151', background: '#0D0D1A', color: 'white' }} />
          </div>

          <button type="submit" disabled={saving} style={{ width: 180, padding: '14px 16px', borderRadius: 14, background: '#F5A623', border: 'none', color: '#0D0D1A', fontWeight: 700, cursor: 'pointer' }}>
            {saving ? 'Enregistrement...' : 'Enregistrer'}
          </button>
        </form>
      </div>
    </div>
  );
}
