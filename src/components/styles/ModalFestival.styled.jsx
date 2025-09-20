import styled, { keyframes } from "styled-components";

export const StyledModal = styled.div`
  position: fixed;
  width: 100vw;
  inset: 0;
  display: flex;
  align-items: end;
  justify-content: center;
  z-index: 99999;
  background-color: rgba(0, 0, 0, 0.5);
  @media (max-width: 800px) {
    align-items: flex-end;
  }
`;

export const InsideModal = styled.div`
  position: relative;
  display: flex;
  flex-direction: column; /* stack content vertically */
  box-shadow: rgba(0, 0, 0, 0.06) 0px 0px 1rem 0px, rgba(0, 0, 0, 0.12) 0px 1rem 1rem 0px;
  border-radius: 23px;
  background-color: white;
  max-width: min(32.5rem, 90vw);
  min-height: min(40rem, calc(100vh - 24px));
  text-align: left;
  width: 100%;
  overflow-y: auto;
  justify-content: space-between;
  height: 90%;
  margin-bottom: 10px;
  -webkit-overflow-scrolling: touch;   /* ← this forces iOS to use its native momentum scroller */

  @media (max-width: 1024px) {
    max-height: 96vh;
    height: 70%;
    min-height: 50vh;
    margin-bottom: 0px;
  }

  @media (max-width: 768px) {
    max-width: 100%;
    width: 100%;
    border-radius: 23px 23px 0 0;
    clip-path: inset(0 round 23px 23px 0 0);
    height: calc(100% - 60px);
    margin-bottom: 0px;

    /* 👇 invisible 1-px extender — not in the flex flow */
    &::after {
      content: '';
      position: absolute;
      left: 0;
      right: 0;
      bottom: -1px;        /* sits just below the box */
      height: 1px;         /* enough to make WebKit think it can scroll */
      pointer-events: none;
    }
  }

`;



export const Eikona = styled.img`
width: 100%;
object-fit: cover;
height:320px;
border-radius:23px 23px 0px 0px;
 @media (max-width: 768px) {
 height: 250px;
}
`;

export const DivSlider = styled.div`
  display: flex;
  overflow-x: auto;
  overflow-y: none;
  gap: 10px;
  padding: 0px 20px 10px 20px;
  min-height: 55px;
  scrollbar-width: thin;
  scrollbar-color: #ccc transparent;
`;

export const ButtonDate = styled.button`
  display: flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;
  height: 45px;                /* 🔹 fixed height */
  line-height: 1;              /* 🔹 consistent text height */
  padding: 0px 12px;
  border-radius: 0px 0px 20px 20px;
  border: 1px solid #ccc;
  cursor: pointer;
  background: ${({ $isActive, theme }) => $isActive ? theme.global.primary : "#f5f5f5"}; 
  color: ${({ $isActive }) => ($isActive ? "#fff" : "#000")};
  font-size: 13px;
  font-weight: ${({ $isActive }) => ($isActive ? "600" : "400")};
  box-shadow: ${({ $isActive }) => ($isActive ? "0px 2px 6px rgba(0,0,0,0.2)" : "none")};
  transition: all 0.2s ease;
  flex-shrink: 0;
  border: none;
`;

export const ButtonShare = styled.button`
  background: rgba(0, 0, 0, 0.6);
  border: none;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  color: white;
  padding: 0;
`;

export const CalendarButton = styled.button`
  background: rgba(0, 0, 0, 0.6);
  color: white;
  border: none;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  margin-top: 6px;
  padding: 0;
`;

export const ShareDropdown = styled.div`
  margin-top: 3px;
  position: absolute;
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  display: flex;
  flex-direction: column;
  padding: 9px;
  gap: 10px;
  align-items: center;
  z-index:999;
`;

export const ToolTipCopy = styled.div`
  position: absolute;
  top: -25px;
  left: 80%;
  transform: translateX(-80%);
  background: #000;
  color: #fff;
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 12px;
  white-space: nowrap;
  box-sizing:border-box;

`;

export const DivPeriexomeno = styled.div`
  padding: 20px;
`;

export const CloseButton = styled.button`
  position: fixed;
  top: 12px;
  left: 50%;
  transform: translateX(-50%) !important;
  background: rgba(255, 255, 255, 0.9);
  color: black;
  border: none;
  border-radius: 50%;
  padding: 4px;
  cursor: pointer;
  transition: background 0.2s ease;
  z-index:9999;
  &:hover {
    background: rgba(255, 255, 255, 0.8);
  }

  svg {
    display: block;
  }
`;


export const CategoryBadge = styled.div`
  position: absolute;
  top: 10px;
  left: 20px;
  background-color: ${(props) => props.theme.global.primary};
  color: white;
  padding: 5px 12px;
  border-radius: 6px;
  font-weight: bold;
  font-size: 0.85rem;
  z-index: 9999;
`;

export const MapBadge = styled.div`
  display: flex;
  align-items: center;
  background-color: rgba(255, 193, 7, 0.15); /* soft yellow */
  color: ${(props) => props.theme.global.tertiary};
  box-sizing: border-box;
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 0.95rem;
  font-weight: 500;
  width: fit-content;
  box-shadow: 0px 2px 6px rgba(0,0,0,0.1);
`;



export const BottomButtons = styled.div`
  display: flex;
  align-items: stretch;
  position: sticky;
  bottom: env(safe-area-inset-bottom, 0);
  left: 0;
  right: 0;
  padding: 0 20px 15px 20px;
  gap: 10px;
  backdrop-filter: blur(5px); /* Adjust the blur radius as needed */
  
`;

export const ActionButton = styled.button`
  display: flex;
  align-items: center;
  gap: 10px;
  justify-content: center;
  flex: 1;
  padding: 12px;
  border: none;
  cursor: pointer;
  font-size: 15px;
  font-weight: 600;
  border-radius: 50px; /* <-- pill shape */
  color: white;
  transition: background 0.2s ease;

  &.link {
    background: ${(props) => props.theme.global.primary};
    &:hover:not(:disabled) {
      opacity: 0.9;
    }
  }

  &.maps {
    background: ${(props) => props.theme.global.secondary};
    &:hover:not(:disabled) {
      opacity: 0.9;
    }
  }

  &:disabled {
    background: #ccc;
    cursor: not-allowed;
    opacity: 0.7;
  }
`;
