import React from 'react';
import styled from 'styled-components';
import { useParams, useNavigate } from 'react-router-dom';
import { useGetCatDetailsQuery } from '../store/api/catApi';

const PageContainer = styled.div`
  padding: 2rem;
`;

const ContentWrapper = styled.div`
  display: flex;
  gap: 2rem;
  margin-top: 1rem;
`;

const CatImage = styled.img`
  max-width: 400px;
  border: 1px solid #ccc;
`;

export const DetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data, error, isLoading } = useGetCatDetailsQuery(id || '');

  if (isLoading) return <p>Loading cat details...</p>;
  if (error || !data) return <p>Failed to load cat details.</p>;

  const breed = data.breeds && data.breeds.length > 0 ? data.breeds[0] : null;

  return (
    <PageContainer>
      <button onClick={() => navigate(-1)}>Back to Gallery</button>

      <ContentWrapper>
        <div>
          <CatImage src={data.url} alt="Cat" />
        </div>

        <div>
          {breed ? (
            <>
              <h2>{breed.name}</h2>
              <p><strong>Temperament:</strong> {breed.temperament}</p>
              <p><strong>Description:</strong> {breed.description}</p>
              <p><strong>Origin:</strong> {breed.origin}</p>
              <p><strong>Life Span:</strong> {breed.life_span} years</p>
            </>
          ) : (
            <>
              <h2>Unknown Breed</h2>
              <p>No breed details available for this cat.</p>
              <p><strong>Image ID:</strong> {data.id}</p>
              <p><strong>Dimensions:</strong> {data.width} x {data.height} px</p>
            </>
          )}
        </div>
      </ContentWrapper>
    </PageContainer>
  );
};
