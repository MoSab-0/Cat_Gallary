import React from 'react';
import styled from 'styled-components';
import { useParams, useNavigate } from 'react-router-dom';
import { useGetCatDetailsQuery } from '../store/api/catApi';

const PageContainer = styled.div`
  padding: 3rem 2rem;
  max-width: 1000px;
  margin: 0 auto;
`;

const ContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
  margin-top: 2rem;
  background-color: var(--card-bg);
  padding: 2rem;
  border-radius: 30px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.05);
  border: 3px dashed var(--secondary-color);

  @media (min-width: 768px) {
    flex-direction: row;
  }
`;

const ImageSection = styled.div`
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: flex-start;
`;

const CatImage = styled.img`
  max-width: 100%;
  border-radius: 20px;
  box-shadow: 0 8px 20px rgba(0,0,0,0.1);
  border: 4px solid white;
`;

const InfoSection = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 1rem;

  h2 {
    font-size: 2.2rem;
    margin-bottom: 0.5rem;
    color: var(--primary-color);
  }

  p {
    font-size: 1.1rem;
    line-height: 1.6;
    color: var(--text-main);
  }

  strong {
    color: var(--primary-hover);
  }
`;

const BackButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background-color: transparent;
  color: var(--primary-color);
  border: 2px solid var(--primary-color);
  
  &:hover:not(:disabled) {
    background-color: var(--primary-color);
    color: white;
  }
`;

export const DetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data, error, isLoading } = useGetCatDetailsQuery(id || '');

  if (isLoading) return <p style={{ textAlign: 'center', fontSize: '1.2rem', padding: '3rem' }}>Investigating details... 🔍🐈</p>;
  if (error || !data) return <p style={{ textAlign: 'center', padding: '3rem' }}>Failed to load cat details. It might be hiding.</p>;

  const breed = data.breeds && data.breeds.length > 0 ? data.breeds[0] : null;

  return (
    <PageContainer>
      <BackButton onClick={() => navigate(-1)}>
        <span>👈</span> Back to Gallery
      </BackButton>

      <ContentWrapper>
        <ImageSection>
          <CatImage src={data.url} alt="Cat" />
        </ImageSection>

        <InfoSection>
          {breed ? (
            <>
              <h2>{breed.name}</h2>
              <p><strong>Temperament:</strong> {breed.temperament}</p>
              <p><strong>Description:</strong> {breed.description}</p>
              <p><strong>Origin:</strong> 🌍 {breed.origin}</p>
              <p><strong>Life Span:</strong> 🕰️ {breed.life_span} years</p>
            </>
          ) : (
            <>
              <h2>Mysterious Feline</h2>
              <p>This cat is a true mystery. No specific breed details are known.</p>
              <p><strong>Image ID:</strong> {data.id}</p>
              <p><strong>Dimensions:</strong> {data.width} x {data.height} px</p>
            </>
          )}
        </InfoSection>
      </ContentWrapper>
    </PageContainer>
  );
};
