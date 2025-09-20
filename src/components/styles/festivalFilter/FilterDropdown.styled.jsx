import styled from "styled-components";

export const FilterWrapper = styled.div`
  position: fixed;
  bottom: 10px;
  right: 10px;
  z-index: 1000;
  @media (max-width:768px){
    width: auto;
    bottom: 70px;
    right: 10px;
  }
`;

export const FilterButton = styled.button`
  position: relative;
  background: ${({ theme, $active }) => $active ? theme.global.primary : theme.global.quaternary};
  color: ${({ theme, $active }) => $active ? theme.global.quaternary : theme.global.tertiary};
  border: 1px solid ${({ theme }) => theme.global.border};
  border-radius: 50%;
  padding: 15px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    background: ${({ theme, $active }) => $active ? theme.global.buttonActiveHover : theme.global.buttonHover};

  }

  @media (max-width: 768px) {
    padding: 9.2px;
  }

  .counter {
    position: absolute;
    top: -5px;
    right: -5px;
    background: ${({ theme }) => theme.global.secondary};
    color: ${({ theme }) => theme.global.quaternary};
    font-size: 10px;
    font-weight: bold;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
  }
`;



export const Dropdown = styled.div`
  position: absolute;
  bottom: 50px;
  right: 0;
  background: ${({ theme }) => theme.global.quaternary};
  color: ${({ theme }) => theme.global.tertiary};
  border: 1px solid ${({ theme }) => theme.global.border};
  border-radius: 12px;
  box-shadow: 0 2px 6px rgba(0,0,0,0.2);
  padding: 10px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 220px;
  z-index: 9999;
  -webkit-overflow-scrolling: touch; /* smooth scroll on iOS */
  cursor: default;
`;

// ResetButton
export const ResetButton = styled.button`
  flex: 1; /* take equal space */
  height: 40px; /* same height for all buttons */
  font-size: 14px;
  font-weight: 500;
  color: ${({ theme }) => theme.global.quaternary};
  background-color: ${({ theme }) => theme.global.secondary};
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: background-color 0.2s ease;

  &:hover {
    opacity: 0.9;
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px rgba(231, 76, 60, 0.4);
  }
`;

// SubmitButton
export const SubmitButton = styled.button`
  flex: 1; /* equal space */
  height: 40px; /* same height */
  font-size: 14px;
  font-weight: 500;
  color: ${({ theme }) => theme.global.quaternary};
  background-color: ${({ theme }) => theme.global.primary};
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: background-color 0.2s ease;

  &:hover {
    opacity: 0.9;
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 2px rgba(52, 152, 219, 0.4);
  }
`;