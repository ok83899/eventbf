import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import AccueilPage from './pages/AccueilPage';
import EvenementsPage from './pages/EvenementsPage';
import EvenementDetailPage from './pages/EvenementDetailPage';
import EvenementEditPage from './pages/EvenementEditPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProfilePage from './pages/ProfilePage';
import TicketsPage from './pages/TicketsPage';
import InscriptionsPage from './pages/InscriptionsPage';
import CreateEventPage from './pages/CreateEventPage';

function PrivateRoute({ children }) {
  return localStorage.getItem('access_token') ? children : <Navigate to="/login" replace />;
}

function OrganisateurRoute({ children }) {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const isOrganisateur = user.role === 'organisateur' || user.role === 'admin';
  return isOrganisateur ? children : <Navigate to="/evenements" replace />;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route
          path="/"
          element={
            <PrivateRoute>
              <AccueilPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/evenements"
          element={
            <PrivateRoute>
              <EvenementsPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/evenements/:id"
          element={
            <PrivateRoute>
              <EvenementDetailPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/evenements/:id/modifier"
          element={
            <PrivateRoute>
              <OrganisateurRoute>
                <EvenementEditPage />
              </OrganisateurRoute>
            </PrivateRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <PrivateRoute>
              <ProfilePage />
            </PrivateRoute>
          }
        />
        <Route
          path="/tickets"
          element={
            <PrivateRoute>
              <TicketsPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/inscriptions"
          element={
            <PrivateRoute>
              <InscriptionsPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/create-evenement"
          element={
            <PrivateRoute>
              <OrganisateurRoute>
                <CreateEventPage />
              </OrganisateurRoute>
            </PrivateRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
