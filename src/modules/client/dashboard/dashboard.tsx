'use client'

import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import MainContent from './components/MainContent';

const Dashboard = () => {
  const [activeSection, setActiveSection] = useState('Dashboard');

  return (
    <div className="flex min-h-screen">
      <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} />
      <MainContent activeSection={activeSection} />
    </div>
  );  
};

export default Dashboard;   
