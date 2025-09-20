import styled from "styled-components";

export const Overlay = styled.div`
  position: fixed;
  inset: 0; /* full screen */
  background: rgba(0, 0, 0, 0.4);
  z-index: 9999; /* just below the menu */
  cursor: default;
`;

export const Container = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  height: 100vh;
  width: 400px;
  max-width: 100%;
  background-color: ${(props) => props.theme.global.quaternary};
  box-shadow: 2px 0 10px rgba(0,0,0,0.2);
  z-index: 10000; /* above overlay */
  overflow-y: auto;
  padding: 20px;
  cursor: default;

  @media (max-width: 768px) {
    width: 80%;
  }
`;


export const LogoWrapper = styled.div`
  margin-bottom: 20px;
  img {
    height: 50px;
  }
`;


export const CloseButton = styled.button`
  position: absolute;
  top: 28px;
  right: 15px;
  border: none;
  background: transparent;
  cursor: pointer;
  color: ${(props) => props.theme.global.tertiary};
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
`;

export const Content = styled.div`

`;