import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createEvenement } from '../services/api';
import Navbar from '../components/Navbar';

const TYPES = [
  { value: 'atelier', label: 'Atelier' },
  { value: 'conference', label: 'Conférence' },
  { value: 'culture', label: 'Culture' },
  { value: 'sport', label: 'Sport' },
  { value: 'musique', label: 'Musique' },
];

export default function CreateEventPage() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const isOrganisateur = user.role === 'organisateur' || user.role === 'admin';

  const [titre, setTitre] = useState('');
  const [description, setDescription] = useState('');
  const [typeEvent, setTypeEvent] = useState('atelier');
  const [dateDebut, setDateDebut] = useState('');
  const [dateFin, setDateFin] = useState('');
  const [lieu, setLieu] = useState('');
  const [ville, setVille] = useState('Ouagadougou');
  const [capacite, setCapacite] = useState(50);
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [estGratuit, setEstGratuit] = useState(false);
  const [statut, setStatut] = useState('publie');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Allow navigation for all authenticated users, but show a banner and disable publishing for non-organizers

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('titre', titre);
      formData.append('description', description);
      formData.append('type_event', typeEvent);
      formData.append('date_debut', dateDebut);
      formData.append('date_fin', dateFin);
      formData.append('lieu', lieu);
      formData.append('ville', ville);
      formData.append('capacite', capacite);
      formData.append('est_gratuit', estGratuit);
      formData.append('statut', statut);
      if (image) {
        formData.append('image', image);
      }

      const response = await createEvenement(formData);
      setMessage('Événement créé avec succès.');
      navigate(`/evenements/${response.data.id}`);
    } catch (err) {
      console.error(err);
      const serverMessage =
        err?.response?.data?.detail ||
        err?.response?.data?.message ||
        err?.response?.data?.non_field_errors?.[0] ||
        err?.response?.data?.error ||
        'Impossible de créer l’événement.';
      setError(serverMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: '#09080b', color: 'white', padding: 24, fontFamily: 'system-ui, sans-serif' }}>
      <Navbar />
      <div style={{ maxWidth: 960, margin: '0 auto', background: '#11111a', borderRadius: 24, padding: 32, boxShadow: '0 20px 60px rgba(0,0,0,0.35)' }}>
        <h1 style={{ marginBottom: 12, fontSize: 32 }}>Créer un événement</h1>
        <p style={{ marginBottom: 24, color: '#9CA3AF' }}>Proposez un nouveau rendez-vous à votre communauté.</p>

          {message && <div style={{ marginBottom: 18, color: '#34D399' }}>{message}</div>}
          {error && <div style={{ marginBottom: 18, color: '#FCA5A5' }}>{error}</div>}
          {!isOrganisateur && (
            <div style={{ marginBottom: 18, padding: '12px 14px', borderRadius: 12, background: 'rgba(59,130,246,0.08)', color: '#BFDBFE' }}>
              Vous n'êtes pas organisateur — vous pouvez préparer un brouillon, mais la publication est réservée aux organisateurs.
            </div>
          )}

        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 18 }}>
          <div style={{ display: 'grid', gap: 10 }}>
            <label style={{ color: '#9CA3AF' }}>Titre</label>
            <input value={titre} onChange={(e) => setTitre(e.target.value)} required style={{ padding: 14, borderRadius: 16, border: '1px solid #374151', background: '#0D0D1A', color: 'white' }} />
          </div>

          <div style={{ display: 'grid', gap: 10 }}>
            <label style={{ color: '#9CA3AF' }}>Description</label>
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} required rows={5} style={{ padding: 14, borderRadius: 16, border: '1px solid #374151', background: '#0D0D1A', color: 'white' }} />
          </div>

          <div style={{ display: 'grid', gap: 10 }}>
            <label style={{ color: '#9CA3AF' }}>Affiche</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0] || null;
                setImage(file);
                if (file) {
                  setImagePreview(URL.createObjectURL(file));
                } else {
                  setImagePreview(null);
                }
              }}
              style={{ padding: 14, borderRadius: 16, border: '1px solid #374151', background: '#0D0D1A', color: 'white' }}
            />
            {imagePreview && (
              <img
                src={imagePreview}
                alt="Aperçu de l’affiche"
                style={{ width: '100%', borderRadius: 16, objectFit: 'cover', maxHeight: 240, marginTop: 10 }}
              />
            )}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
            <div style={{ display: 'grid', gap: 10 }}>
              <label style={{ color: '#9CA3AF' }}>Type</label>
              <select value={typeEvent} onChange={(e) => setTypeEvent(e.target.value)} style={{ padding: 14, borderRadius: 16, border: '1px solid #374151', background: '#0D0D1A', color: 'white' }}>
                {TYPES.map((type) => (
                  <option key={type.value} value={type.value}>{type.label}</option>
                ))}
              </select>
            </div>

            <div style={{ display: 'grid', gap: 10 }}>
              <label style={{ color: '#9CA3AF' }}>Statut</label>
              <select value={statut} onChange={(e) => setStatut(e.target.value)} style={{ padding: 14, borderRadius: 16, border: '1px solid #374151', background: '#0D0D1A', color: 'white' }}>
                <option value="publie">Publié</option>
                <option value="brouillon">Brouillon</option>
                <option value="annule">Annulé</option>
                <option value="termine">Terminé</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
            <div style={{ display: 'grid', gap: 10 }}>
              <label style={{ color: '#9CA3AF' }}>Début</label>
              <input value={dateDebut} onChange={(e) => setDateDebut(e.target.value)} type="datetime-local" required style={{ padding: 14, borderRadius: 16, border: '1px solid #374151', background: '#0D0D1A', color: 'white' }} />
            </div>
            <div style={{ display: 'grid', gap: 10 }}>
              <label style={{ color: '#9CA3AF' }}>Fin</label>
              <input value={dateFin} onChange={(e) => setDateFin(e.target.value)} type="datetime-local" required style={{ padding: 14, borderRadius: 16, border: '1px solid #374151', background: '#0D0D1A', color: 'white' }} />
            </div>
          </div>

          <div style={{ display: 'grid', gap: 10 }}>
            <label style={{ color: '#9CA3AF' }}>Lieu</label>
            <input value={lieu} onChange={(e) => setLieu(e.target.value)} required style={{ padding: 14, borderRadius: 16, border: '1px solid #374151', background: '#0D0D1A', color: 'white' }} />
          </div>

          <div style={{ display: 'grid', gap: 10 }}>
            <label style={{ color: '#9CA3AF' }}>Ville</label>
            <input value={ville} onChange={(e) => setVille(e.target.value)} required style={{ padding: 14, borderRadius: 16, border: '1px solid #374151', background: '#0D0D1A', color: 'white' }} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18, alignItems: 'center' }}>
            <label style={{ color: '#9CA3AF' }}>
              <input type="checkbox" checked={estGratuit} onChange={(e) => setEstGratuit(e.target.checked)} style={{ marginRight: 8 }} /> Gratuit
            </label>
            <div style={{ display: 'grid', gap: 10 }}>
              <label style={{ color: '#9CA3AF' }}>Capacité</label>
              <input value={capacite} onChange={(e) => setCapacite(Number(e.target.value))} type="number" min="1" style={{ padding: 14, borderRadius: 16, border: '1px solid #374151', background: '#0D0D1A', color: 'white' }} />
            </div>
          </div>

          <button type="submit" disabled={loading || !isOrganisateur} style={{ width: 220, padding: '14px 16px', borderRadius: 16, border: 'none', background: isOrganisateur ? '#F5A623' : '#9CA3AF', color: '#0D0D1A', fontWeight: 700, cursor: isOrganisateur ? 'pointer' : 'not-allowed' }}>
            {loading ? 'Création...' : isOrganisateur ? 'Publier l’événement' : 'Publication réservée aux organisateurs'}
          </button>
        </form>
      </div>
    </div>
  );
}
