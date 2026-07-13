import React from 'react';
import { NavLink } from 'react-router-dom';
import styled from 'styled-components';

const NavContainer = styled.nav`
  padding: 1rem 2rem;
  background-color: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(10px);
  border-bottom: 2px dashed var(--secondary-color);
  display: flex;
  justify-content: center;
  gap: 1.5rem;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.03);
  position: sticky;
  top: 0;
  z-index: 100;
`;

const StyledNavLink = styled(NavLink)`
  padding: 0.6rem 1.5rem;
  color: var(--text-main);
  text-decoration: none;
  border-radius: 20px;
  font-weight: 600;
  transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  background-color: transparent;

  &:hover {
    color: var(--primary-color);
    background-color: var(--bg-color);
    transform: translateY(-2px);
  }

  &.active {
    background-color: var(--primary-color);
    color: white;
    box-shadow: 0 4px 10px rgba(247, 140, 107, 0.3);
  }
`;

export const Navigation: React.FC = () => {
  return (
    <NavContainer>
      <StyledNavLink to="/">🐾 Random Cat</StyledNavLink>
      <StyledNavLink to="/gallery">📸 Gallery</StyledNavLink>
    </NavContainer>
  );
};
