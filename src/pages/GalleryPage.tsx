import React from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { useGetGalleryCatsQuery } from '../store/api/catApi';

const PageContainer = styled.div`
  padding: 3rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
`;

const Title = styled.h2`
  font-size: 2.5rem;
  margin-bottom: 2rem;
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;

  &::before, &::after {
    content: '🐾';
    font-size: 1.8rem;
  }
`;

const GalleryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 1.5rem;
  padding: 1rem 0;
`;

const ImageCard = styled.div`
  aspect-ratio: 1;
  border: 3px solid var(--secondary-color);
  border-radius: 20px;
  cursor: pointer;
  background-color: var(--card-bg);
  overflow: hidden;
  transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
  
  &:hover {
    transform: translateY(-8px) scale(1.02);
    box-shadow: 0 15px 25px rgba(255, 182, 193, 0.5);
    border-color: var(--primary-color);
  }

  img {
    transition: transform 0.5s ease;
  }

  &:hover img {
    transform: scale(1.1);
  }
`;

const CatImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const LoadingText = styled.p`
  text-align: center;
  font-size: 1.2rem;
  color: var(--primary-color);
  font-weight: 600;
  animation: bounce 1s infinite;

  @keyframes bounce {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-10px); }
  }
`;

export const GalleryPage: React.FC = () => {
  const { data, error, isLoading } = useGetGalleryCatsQuery({ limit: 12, page: 0 });
  const navigate = useNavigate();

  const handleImageClick = (id: string) => {
    navigate(`/details/${id}`);
  };

  return (
    <PageContainer>
      <Title>Purr-fect Gallery</Title>
      
      {isLoading && <LoadingText>Gathering the clowder... 🐈🐈‍⬛</LoadingText>}
      {error && <p style={{ textAlign: 'center' }}>Failed to load gallery.</p>}
      
      <GalleryGrid>
        {data && data.map((cat) => (
          <ImageCard key={cat.id} onClick={() => handleImageClick(cat.id)}>
            <CatImage src={cat.url} alt="Gallery cat" loading="lazy" />
          </ImageCard>
        ))}
      </GalleryGrid>
    </PageContainer>
  );
};
