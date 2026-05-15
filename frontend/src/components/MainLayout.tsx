import React from 'react';
import { Outlet } from 'react-router-dom';
import NotificationAlert from './NotificationAlert';
import VoiceTrigger from './VoiceTrigger';

const MainLayout: React.FC = () => {
  return (
    <>
      <NotificationAlert />
      <VoiceTrigger />
      <Outlet />
    </>
  );
};

export default MainLayout;
