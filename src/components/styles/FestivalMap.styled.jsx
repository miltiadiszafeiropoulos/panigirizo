// FestivalMap.styled.jsx
import styled from "styled-components";

export const ClusterIcon = styled.div`
  background-color: #4286f4bd;
  border-radius: 50%;
  padding: 10px;
  color: white;
  font-weight: bold;
  text-align: center;
  line-height: 20px;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

// festival pins with image
export const MarkerWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const MarkerImage = styled.img`
  width: 50px;
  height: 50px;
  border-radius: 8px;
  object-fit: cover;
  border: 2px solid white;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
  @media (min-width: 1920px) {
    width: 80px;
    height: 80px;
  }
`;

// the arrow for festivals-pins
export const Triangle = styled.div`
  width: 0;
  height: 0;
  border-left: 8px solid transparent;
  border-right: 8px solid transparent;
  border-top: 10px solid white;
  margin-top: -2px;
`;

// Badge showing count of festivals at same location
export const CountBadge = styled.div`
  position: absolute;
  top: -5px;
  right: -5px;
  color: white;
  border-radius: 50%;
  width: 20px;
  height: 20px;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 12px;
  font-weight: bold;
  box-shadow: 0 0 2px rgba(0, 0, 0, 0.5);
`;

export const MenuDiv = styled.div`
  position: fixed;
  top: 20px;
  left: 10px;
  display: flex;
  flex-direction: column;
  gap: 5px;
  z-index: 1000;

  button {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 6px 10px;
    background: ${(props) => props.theme.global.quaternary};
    color: ${(props) => props.theme.global.tertiary};
    border: 1px solid ${(props) => props.theme.global.border};
    border-radius: 6px;
    cursor: pointer;
    font-size: 14px;
    gap: 4px;
    min-width: 45px;

    &:hover {
      background: ${(props) => props.theme.global.buttonHover};
    }

    svg {
      vertical-align: middle;
    }
  }
`;

export const FestivalsButton = styled.button`
  background: ${({ theme, $active }) => $active ? theme.global.primary : theme.global.quaternary};
  color: ${({ theme, $active }) => $active ? theme.global.quaternary : theme.global.tertiary};
  border: 1px solid ${({ theme }) => theme.global.border};
  border-radius: 50%;
  padding: 15px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  position: fixed;
  bottom: 75px;
  right: 10px;
  z-index: 1000;

  /* Make the button a positioning context */
  position: fixed;
  @media (max-width: 768px) {
    padding: 9.2px;
    width: auto;
    bottom: 120px;
    right: 10px;
  }

  &:hover {
    background: ${({ theme, $active }) =>
      $active ? theme.global.buttonActiveHover : theme.global.buttonHover};
  }

  /* Counter bubble */
.counter {
  position: absolute;
  top: -5px;
  right: -5px;
  background: ${({ theme }) => theme.global.secondary};
  color: ${({ theme }) => theme.global.quaternary};
  font-size: 10px;
  font-weight: bold;
  min-width: 18px;
  height: 18px;
  padding: 0 5px; /* makes room for big numbers */
  border-radius: 999px; /* circle if small, pill if big */
  display: flex;
  align-items: center;
  justify-content: center;
  line-height: 1;
  white-space: nowrap; /* prevent breaking */
}

`;
