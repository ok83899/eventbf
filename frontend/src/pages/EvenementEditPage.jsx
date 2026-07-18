import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getEvenement, updateEvenement } from '../services/api';
import Navbar from '../components/Navbar';

const TYPES = [
  { value: 'atelier', label: 'Atelier' },
  { value: 'conference', label: 'Conférence' },
  { value: 'culture', label: 'Culture' },
  { value: 'sport', label: 'Sport' },
  { value: 'musique', label: 'Musique' },
];

export default function EvenementEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const [evenement, setEvenement] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [saving, setSaving] = useState(false);

  const [titre, setTitre] = useState('');
  const [description, setDescription] = useState('');
  const [typeEvent, setTypeEvent] = useState('atelier');
  const [dateDebut, setDateDebut] = useState('');
  const [dateFin, setDateFin] = useState('');
  const [lieu, setLieu] = useState('');
  const [ville, setVille] = useState('Ouagadougou');
  const [capacite, setCapacite] = useState(50);
  const [estGratuit, setEstGratuit] = useState(false);
  const [statut, setStatut] = useState('publie');

  useEffect(() => {
    getEvenement(id)
      .then((res) => {
        setEvenement(res.data);
        setTitre(res.data.titre || '');
        setDescription(res.data.description || '');
        setTypeEvent(res.data.type_event || 'atelier');
        setDateDebut(res.data.date_debut?.slice(0, 16) || '');
        setDateFin(res.data.date_fin?.slice(0, 16) || '');
        setLieu(res.data.lieu || '');
        setVille(res.data.ville || 'Ouagadougou');
        setCapacite(res.data.capacite || 50);
        setEstGratuit(res.data.est_gratuit || false);
        setStatut(res.data.statut || 'publie');
      })
      .catch(() => setError('Impossible de charger cet événement.'))
      .finally(() => setLoading(false));
  }, [id]);

  const canEdit = evenement?.organisateur?.id === user.id;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setSaving(true);
    try {
      await updateEvenement(id, {
        titre,
        description,
        type_event: typeEvent,
        date_debut: dateDebut,
        date_fin: dateFin,
        lieu,
        ville,
        capacite,
        est_gratuit: estGratuit,
        statut,
      });
      setMessage('Événement mis à jour avec succès.');
      navigate(`/evenements/${id}`);
    } catch (err) {
      const serverMessage =
        err?.response?.data?.detail ||
        err?.response?.data?.message ||
        err?.response?.data?.non_field_errors?.[0] ||
        err?.response?.data?.error ||
        'Impossible de mettre à jour l’événement.';
      setError(serverMessage);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', background: '#09080b', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>
        Chargement...
      </div>
    );
  }

  if (evenement && !canEdit) {
    return (
      <div style={{ minHeight: '100vh', background: '#09080b', color: 'white', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16 }}>
        <p style={{ color: '#D1D5DB' }}>Accès refusé : vous n'êtes pas l'organisateur de cet événement.</p>
        <button
          onClick={() => navigate(`/evenements/${id}`)}
          style={{ background: '#F5A623', color: '#0D0D1A', border: 'none', borderRadius: 999, padding: '10px 18px', fontWeight: 700, cursor: 'pointer' }}
        >
          Retour à l'événement
        </button>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ minHeight: '100vh', background: '#09080b', color: 'white', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16 }}>
        <p style={{ color: '#D1D5DB' }}>{error}</p>
        <button
          onClick={() => navigate(`/evenements/${id}`)}
          style={{ background: '#F5A623', color: '#0D0D1A', border: 'none', borderRadius: 999, padding: '10px 18px', fontWeight: 700, cursor: 'pointer' }}
        >
          Retour à l'événement
        </button>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: '#09080b', color: 'white', padding: 24, fontFamily: 'system-ui, sans-serif' }}>
      <Navbar />
      <div style={{ maxWidth: 960, margin: '0 auto', background: '#11111a', borderRadius: 24, padding: 32, boxShadow: '0 20px 60px rgba(0,0,0,0.35)' }}>
        <h1 style={{ marginBottom: 12, fontSize: 32 }}>Modifier l'événement</h1>
        <p style={{ marginBottom: 24, color: '#9CA3AF' }}>Mettez à jour les informations de votre événement.</p>

        {message && <div style={{ marginBottom: 18, color: '#34D399' }}>{message}</div>}
        {error && <div style={{ marginBottom: 18, color: '#FCA5A5' }}>{error}</div>}

        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 18 }}>
          <div style={{ display: 'grid', gap: 10 }}>
            <label style={{ color: '#9CA3AF' }}>Titre</label>
            <input value={titre} onChange={(e) => setTitre(e.target.value)} required style={{ padding: 14, borderRadius: 16, border: '1px solid #374151', background: '#0D0D1A', color: 'white' }} />
          </div>

          <div style={{ display: 'grid', gap: 10 }}>
            <label style={{ color: '#9CA3AF' }}>Description</label>
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} required rows={5} style={{ padding: 14, borderRadius: 16, border: '1px solid #374151', background: '#0D0D1A', color: 'white' }} />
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

          <button type="submit" disabled={saving} style={{ width: 180, padding: '14px 16px', borderRadius: 16, border: 'none', background: '#F5A623', color: '#0D0D1A', fontWeight: 700, cursor: 'pointer' }}>
            {saving ? 'Enregistrement...' : 'Enregistrer les modifications'}
          </button>
        </form>
      </div>
    </div>
  );
}
