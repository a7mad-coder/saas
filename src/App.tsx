import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from '@/context/AppContext';
import Layout from '@/components/layout/Layout';
import Dashboard from '@/pages/Dashboard';
import Discover from '@/pages/Discover';
import SavedLists from '@/pages/SavedLists';
import ListDetails from '@/pages/ListDetails';
import Campaigns from '@/pages/Campaigns';
import CampaignDetail from '@/pages/CampaignDetail';
import Finance from '@/pages/Finance';
import SettingsPage from '@/pages/SettingsPage';
import Placeholder from '@/pages/Placeholder';

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/discover" element={<Discover />} />
            <Route path="/saved-lists" element={<SavedLists />} />
            <Route path="/saved-lists/:id" element={<ListDetails />} />
            <Route path="/campaigns" element={<Campaigns />} />
            <Route path="/campaigns/:id" element={<CampaignDetail />} />
            <Route path="/finance" element={<Finance />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/team" element={<Placeholder title="Team" />} />
            <Route path="/templates" element={<Placeholder title="Templates" />} />
          </Route>
        </Routes>
      </AppProvider>
    </BrowserRouter>
  );
}
