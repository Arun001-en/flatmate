import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { DataProvider } from './context/DataContext';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import HomePage from './pages/HomePage';
import LifestyleQuizPage from './pages/LifestyleQuizPage';
import RoommateMatchesPage from './pages/RoommateMatchesPage';
import FlatListingsPage from './pages/FlatListingsPage';
import FlatDetailPage from './pages/FlatDetailPage';
import AddPropertyPage from './pages/AddPropertyPage';
import MyPropertiesPage from './pages/MyPropertiesPage';
import MapViewPage from './pages/MapViewPage';
import ChatPage from './pages/ChatPage';
import SavedComparePage from './pages/SavedComparePage';
import AdminPanelPage from './pages/AdminPanelPage';
import AiAssistantToolsPage from './pages/AiAssistantToolsPage';
import AuthModalPage from './pages/AuthModalPage';
import ProfilePage from './pages/ProfilePage';

function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <BrowserRouter>
          <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <Navbar />
            <main style={{ flex: 1 }}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/quiz" element={<LifestyleQuizPage />} />
                <Route path="/matches" element={<RoommateMatchesPage />} />
                <Route path="/flats" element={<FlatListingsPage />} />
                <Route path="/flat/:id" element={<FlatDetailPage />} />
                <Route path="/add-property" element={<AddPropertyPage />} />
                <Route path="/post" element={<AddPropertyPage />} />
                <Route path="/my-properties" element={<MyPropertiesPage />} />
                <Route path="/map" element={<MapViewPage />} />
                <Route path="/chat" element={<ChatPage />} />
                <Route path="/messages" element={<ChatPage />} />
                <Route path="/saved" element={<SavedComparePage />} />
                <Route path="/admin" element={<AdminPanelPage />} />
                <Route path="/ai-hub" element={<AiAssistantToolsPage />} />
                <Route path="/auth" element={<AuthModalPage />} />
                <Route path="/profile" element={<ProfilePage />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </BrowserRouter>
      </DataProvider>
    </AuthProvider>
  );
}

export default App;