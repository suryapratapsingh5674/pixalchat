import React, { useState } from 'react';
import { ViewState } from './types';
import { Layout } from './components/Layout';
import { LoginView } from './views/LoginView';
import { CreateProfileView } from './views/CreateProfileView';
import { DashboardView } from './views/DashboardView';
import { ProfileView } from './views/ProfileView';
import { SettingsView } from './views/SettingsView';

function App() {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.LOGIN);

  const renderView = () => {
    switch (currentView) {
      case ViewState.LOGIN:
        return <LoginView onChangeView={setCurrentView} />;
      case ViewState.CREATE_PROFILE:
        return <CreateProfileView onChangeView={setCurrentView} />;
      case ViewState.DASHBOARD:
        return (
          <Layout currentView={currentView} onChangeView={setCurrentView}>
            <DashboardView />
          </Layout>
        );
      case ViewState.PROFILE:
        return (
          <Layout currentView={currentView} onChangeView={setCurrentView}>
            <ProfileView />
          </Layout>
        );
      case ViewState.SETTINGS:
        return (
          <Layout currentView={currentView} onChangeView={setCurrentView}>
            <SettingsView />
          </Layout>
        );
      default:
        return <LoginView onChangeView={setCurrentView} />;
    }
  };

  return renderView();
}

export default App;