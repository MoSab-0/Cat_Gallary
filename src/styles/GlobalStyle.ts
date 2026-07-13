import { createGlobalStyle } from 'styled-components';

export const GlobalStyle = createGlobalStyle`
  * {
    box-sizing: border-box;
  }

  body {
    /* Using styles from index.css mostly */
  }

  button {
    cursor: pointer;
    font-family: inherit;
    font-weight: 600;
    font-size: 1rem;
    padding: 0.6em 1.5em;
    border-radius: 20px; /* Soft pill shape */
    border: none;
    background-color: var(--primary-color, #f78c6b);
    color: white;
    transition: all 0.2s ease-in-out;
    box-shadow: 0 4px 6px rgba(247, 140, 107, 0.2);
  }

  button:hover:not(:disabled) {
    background-color: var(--primary-hover, #ff7854);
    transform: translateY(-2px);
    box-shadow: 0 6px 12px rgba(247, 140, 107, 0.3);
  }

  button:active:not(:disabled) {
    transform: translateY(0);
    box-shadow: 0 2px 4px rgba(247, 140, 107, 0.2);
  }

  button:disabled {
    background-color: #e0e0e0;
    color: #a0a0a0;
    cursor: not-allowed;
    box-shadow: none;
  }
`;
