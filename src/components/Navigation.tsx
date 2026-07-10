import React from 'react';
import { NavLink } from 'react-router-dom';
import styled from 'styled-components';

const NavContainer = styled.nav`
  padding: 1rem;
  background-color: #fff;
  border-bottom: 1px solid #ccc;
  display: flex;
  gap: 1rem;
`;

const StyledNavLink = styled(NavLink)`
  padding: 0.5rem 1rem;
  color: #333;
  text-decoration: none;
  border: 1px solid transparent;

  &:hover {
    text-decoration: underline;
  }

  &.active {
    font-weight: bold;
    border: 1px solid #ccc;
    background-color: #eee;
  }
`;

export const Navigation: React.FC = () => {
  return (
    <NavContainer>
      <StyledNavLink to="/">Random Cat</StyledNavLink>
      <StyledNavLink to="/gallery">Gallery</StyledNavLink>
    </NavContainer>
  );
};
