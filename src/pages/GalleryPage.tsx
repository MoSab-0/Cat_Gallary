import React from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { useGetGalleryCatsQuery } from '../store/api/catApi';

const PageContainer = styled.div`
  padding: 2rem;
`;

const GalleryGrid = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
`;

const ImageCard = styled.div`
  width: 200px;
  height: 200px;
  border: 1px solid #ddd;
  border-radius: 8px;
  cursor: pointer;
  background-color: #eee;
  overflow: hidden;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.15);
    border-color: #aaa;
  }

  img {
    transition: transform 0.3s ease;
  }

  &:hover img {
    transform: scale(1.05);
  }
`;

const CatImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

export const GalleryPage: React.FC = () => {
  const { data, error, isLoading } = useGetGalleryCatsQuery({ limit: 12, page: 0 });
  const navigate = useNavigate();

  const handleImageClick = (id: string) => {
    navigate(`/details/${id}`);
  };

  return (
    <PageContainer>
      <h2>Cat Gallery</h2>
      
      {isLoading && <p>Loading gallery...</p>}
      {error && <p>Failed to load gallery.</p>}
      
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
