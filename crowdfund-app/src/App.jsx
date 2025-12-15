import { useState } from 'react';
import { Layout } from './components/Layout';
import Dashboard from './pages/Dashboard';
import Explore from './pages/Explore';
import MyDonations from './pages/MyDonations';

const Home = () => <div className="text-white text-2xl font-bold">🏠 Home Page </div>;
const CreateCampaign = () => <div className="text-white text-2xl font-bold">➕ Create Campaign Form </div>;
const CampaignDetails = () => <div className="text-white text-2xl font-bold">ℹ️ Campaign Details </div>;

function App() {
  // This state controls which page is visible
  const [activePage, setActivePage] = useState('dashboard');

  // Function to render the correct component based on state
  const renderPage = () => {
    switch (activePage) {
      case 'home': return <Home />;
      case 'dashboard': return <Dashboard />;
      case 'explore': return <Explore />;
      case 'create': return <CreateCampaign />;
      case 'details': return <CampaignDetails />;
      case 'donations': return <MyDonations />;
      default: return <Dashboard />;
    }
  };

  return (
    <Layout activePage={activePage} setActivePage={setActivePage}>
      {renderPage()}
    </Layout>
  );
}

export default App;