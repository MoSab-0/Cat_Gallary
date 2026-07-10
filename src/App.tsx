import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Navigation } from './components/Navigation';
import { RandomPage } from './pages/RandomPage';
import { GalleryPage } from './pages/GalleryPage';
import { DetailsPage } from './pages/DetailsPage';
import styled from 'styled-components';

const AppContainer = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
`;

const MainContent = styled.main`
  flex: 1;
`;

const App: React.FC = () => {
  return (
    <AppContainer>
      <Navigation />
      <MainContent>
        <Routes>
          <Route path="/" element={<RandomPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/details/:id" element={<DetailsPage />} />
        </Routes>
      </MainContent>
    </AppContainer>
  );
};

export default App;
