import React from 'react';
import styled from 'styled-components';
import { useGetRandomCatQuery, useLazyGetRandomCatQuery } from '../store/api/catApi';

const PageContainer = styled.div`
  padding: 3rem 2rem;
  text-align: center;
  max-width: 800px;
  margin: 0 auto;
`;

const Title = styled.h2`
  font-size: 2.5rem;
  margin-bottom: 2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;

  &::before, &::after {
    content: '🐱';
    font-size: 2rem;
  }
`;

const ImageContainer = styled.div`
  margin: 1.5rem auto;
  width: 100%;
  max-width: 500px;
  aspect-ratio: 1;
  border: 4px dashed var(--secondary-color);
  border-radius: 30px;
  background-color: var(--card-bg);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(255, 182, 193, 0.4);
  position: relative;
`;

const CatImageElement = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;

  &:hover {
    transform: scale(1.05);
  }
`;

const LoadingText = styled.p`
  font-size: 1.2rem;
  color: var(--primary-color);
  font-weight: 600;
  animation: pulse 1.5s infinite;

  @keyframes pulse {
    0% { opacity: 0.6; }
    50% { opacity: 1; }
    100% { opacity: 0.6; }
  }
`;

const FetchButton = styled.button`
  margin-top: 1rem;
  font-size: 1.2rem;
  padding: 0.8em 2em;
  display: inline-flex;
  align-items: center;
  gap: 8px;
`;

export const RandomPage: React.FC = () => {
  const { data, error, isLoading, isFetching } = useGetRandomCatQuery();
  const [trigger] = useLazyGetRandomCatQuery();

  const handleFetchNewCat = () => {
    trigger();
  };

  const loading = isLoading || isFetching;

  return (
    <PageContainer>
      <Title>Meet a Random Friend!</Title>
      <ImageContainer>
        {loading && <LoadingText>Summoning cat... 🧶</LoadingText>}
        {error && <p>Oh no! The cat ran away.</p>}
        {!loading && !error && data && data.length > 0 && (
          <CatImageElement src={data[0].url} alt="A random cat" />
        )}
      </ImageContainer>
      <FetchButton onClick={handleFetchNewCat} disabled={loading}>
        {loading ? 'Meowing...' : 'Find a new cat 🐟'}
      </FetchButton>
    </PageContainer>
  );
};
