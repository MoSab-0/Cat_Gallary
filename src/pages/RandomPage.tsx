import React from 'react';
import styled from 'styled-components';
import { useGetRandomCatQuery, useLazyGetRandomCatQuery } from '../store/api/catApi';

const PageContainer = styled.div`
  padding: 2rem;
  text-align: center;
`;

const ImageContainer = styled.div`
  margin: 1rem auto;
  width: 400px;
  height: 400px;
  border: 1px solid #ccc;
  background-color: #eee;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const CatImageElement = styled.img`
  max-width: 100%;
  max-height: 100%;
`;

const FetchButton = styled.button`
  padding: 0.5rem 1rem;
  font-size: 1rem;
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
      <h2>Random Cat</h2>
      <ImageContainer>
        {loading && <p>Loading...</p>}
        {error && <p>Error loading image.</p>}
        {!loading && !error && data && data.length > 0 && (
          <CatImageElement src={data[0].url} alt="A random cat" />
        )}
      </ImageContainer>
      <FetchButton onClick={handleFetchNewCat} disabled={loading}>
        {loading ? 'Loading...' : 'Get Another Cat'}
      </FetchButton>
    </PageContainer>
  );
};
