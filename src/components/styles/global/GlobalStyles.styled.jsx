import { createGlobalStyle } from "styled-components";

export const GlobalStyles = createGlobalStyle`
  html, body {
    margin: 0;
    padding: 0;
    height: 100%;
    font-family: 'Geologica', sans-serif !important;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    scroll-behavior: smooth;
    background: ${(props) => props.theme.global.quaternary};
  
  }


  /* Ensure the map container takes full height but respects keyboard */
  .map-container {
    height: 100vh;
    width: 100%;
    position: relative;
  }

  @media (max-width: 768px) {
    html, body {
      height: 100%;
      overflow: hidden;
    }

    .map-container {
      height: calc(100vh - env(safe-area-inset-top) - env(safe-area-inset-bottom));
    }
  }


  h1 {
    font-size: 30px;
    @media (max-width: 768px) {
      font-size: 23px;
    }
  }

  h1, h2, h3, h4, h5, h6, button {
    font-weight: 700;
  }

  input, select, label {
    font-family: 'Geologica', sans-serif !important;
  }

  label{
   font-size: 13px;
  }

  /* Scrollbar styles */
  ::-webkit-scrollbar {
    width: 6px;
    height: 12px;
  }

  .ps-sidebar-container::-webkit-scrollbar {
    width: 0.01px;
  }

  ::-webkit-scrollbar-track {
    background: ${(props) => props.theme.global.white};
  }

  ::-webkit-scrollbar-thumb {
    background: ${(props) => props.theme.global.blue};
    border-radius: 6px;
  }

  ::-webkit-scrollbar-thumb:hover {
    background: #12a6c0ff;
  }

  /* SweetAlert2 buttons */
  .swal2-confirm-button {
    background: ${(props) => props.theme.global.primary};
    color: ${(props) => props.theme.global.primary};
    font-size: 1rem;
    padding: 0.6em 1.4em;
    border: none;
    border-radius: 0.5em;
    cursor: pointer;
    transition: background 0.2s ease;
  }

  .swal2-confirm-button:hover {
    background: ${(props) => props.theme.global.primary};
  }

  .swal2-cancel-button {
    background: ${(props) => props.theme.global.primary};
    color: ${(props) => props.theme.global.primary};
    font-size: 1rem;
    padding: 0.6em 1.4em;
    border: none;
    border-radius: 0.5em;
    cursor: pointer;
    transition: opacity 0.2s ease;
  }

  .swal2-cancel-button:hover {
    opacity: 0.8;
  }
`;
