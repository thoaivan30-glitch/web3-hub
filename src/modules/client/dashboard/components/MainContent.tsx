import React from 'react';
import DashboardPage from './section-sidebar/DashboardPage';

interface MainContentProps {
  activeSection: string;
}

const MainContent: React.FC<MainContentProps> = ({ activeSection }) => {
  const renderContent = () => {
    switch (activeSection) {
      case 'Dashboard':
        return <DashboardPage />;
      case 'Listings':
        return (
          <div className="p-8">
            <h1 className="text-3xl font-bold text-white mb-4">Listings</h1>
            <p className="text-gray-400">Your listings will appear here.</p>
          </div>
        );
      case 'Change Password':
        return (
          <div className="p-8">
            <h1 className="text-3xl font-bold text-white mb-4">Change Password</h1>
            <p className="text-gray-400">Update your password here.</p>
          </div>
        );
      case 'Saved Items':
        return (
          <div className="p-8">
            <h1 className="text-3xl font-bold text-white mb-4">Saved Items</h1>
            <p className="text-gray-400">Your saved items will appear here.</p>
          </div>
        );
      case 'Notifications':
        return (
          <div className="p-8">
            <h1 className="text-3xl font-bold text-white mb-4">Notifications</h1>
            <p className="text-gray-400">Your notifications will appear here.</p>
          </div>
        );
      case 'Settings':
        return (
          <div className="p-8">
            <h1 className="text-3xl font-bold text-white mb-4">Settings</h1>
            <p className="text-gray-400">Manage your settings here.</p>
          </div>
        );
      default:
        return <DashboardPage />;
    }
  };

  return (
    <div 
      className="flex-1 overflow-y-auto relative"
      style={{
        backgroundImage: 'url(/image/FAQs/banner-faqs.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundAttachment: 'fixed'
      }}
    >
      {/* Dark overlay for better readability */}
      <div className="absolute inset-0 bg-black/50 pointer-events-none"></div>
      
      {/* Content */}
      <div className="relative z-10">
        {renderContent()}
      </div>
    </div>
  );
};

export default MainContent;