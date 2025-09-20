import styled from "styled-components";

export const CardActionIcon = styled.div`
  position: absolute;
  bottom: -5px;
  right: -5px;
  background: ${(props) => props.theme.global.primary};
  color: white;
  border-radius: 50%;
  padding: 4.5px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.9rem;
  pointer-events: none; /* icon doesn’t block clicks */
`;

export const CloseButton = styled.button`
  margin-right: 20px;
  border: none;
  background: white;
  border-radius: 9999px;
  cursor: pointer;
  color: ${(props) => props.theme.global.tertiary};
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  z-index: 10;
`;



export const StyledModal = styled.div`
  position: fixed;
  width: 100vw;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  background-color: rgba(0, 0, 0, 0.5);

  @media (max-width: 800px) {
    align-items: flex-end; /* Bottom sheet on mobile */
  }
`;

export const InsideModal = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  box-shadow: rgba(0, 0, 0, 0.06) 0px 0px 1rem 0px, rgba(0, 0, 0, 0.12) 0px 1rem 1rem 0px;
  background-color: white;
  text-align: left;
  width: 100%;
  max-height: 100dvh;
  overflow: hidden; /* scroll handled by ModalContent */
  -webkit-overflow-scrolling: touch;
`;


export const FestivalGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.3rem;

  @media (max-width: 800px) {
    grid-template-columns: 1fr;
  }
`;


export const ModalContent = styled.div`
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  height: 100vh;
  padding: 4rem 1rem 3.5rem 1rem;
  position: relative;
`;


export const FestivalCard = styled.div`
  position: relative; /* so the icon can be positioned inside */
  border: 1px solid #ddd;
  border-radius: 12px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 10px;
  background: #fafafa;
  transition: transform 0.2s ease;

  &:hover {
    transform: translateY(-2px);
  }
`;



export const FestivalImage = styled.img`
  width: 120px;
  height: 100%;
  border-radius: 8px 0px 0px 8px;
  object-fit: cover;
`;

export const FestivalInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 12px;
`;

export const FestivalTitle = styled.h3`
  margin: 0;
  font-size: 1rem;
`;

export const FestivalDateTime = styled.p`
  margin: 0;
  font-size: 0.85rem;
  color: black;
  display: flex;
  align-items: center;
  gap: 5px;
`;

export const FestivalLocation = styled.p`
  margin: 0;
  font-size: 0.8rem;
  color: black;
  display: flex;
  align-items: center;
  gap: 5px;
`;

// pagination
export const PaginationWrapper = styled.div`
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin: 1rem 0;
`;
export const PaginationButton = styled.button`
  background-color: ${(props) => (props.active ? props.theme.global.secondary : props.theme.global.primary)};
  color: white;
  border: none;
  padding: 0.4rem 0.8rem;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.9rem;
  transition: background 0.2s ease;

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  &:hover:not(:disabled) {
    background-color: ${(props) => (props.active ? props.theme.global.secondary : props.theme.global.secondary)};
  }
`;

export const PaginationCurrent = styled.span`
  font-weight: bold;
  font-size: 0.9rem;
  display: flex;
  align-items: center;
`;


export const EmptyMessage = styled.div`
  text-align: center;
  font-size: 1.1rem;
  color: #666;
  padding: 40px 20px;
  font-weight: 500;
`;


// Round sort toggle button
export const SortButton = styled.button`
  width: 30px;
  height: 30px;
  border-radius: 50%;   /* round circle */
  background: #fff;
  border: 1px solid #ccc;
  display: flex; 
  margin-left: 20px;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 999999;
`;


export const SortDropdown = styled.div`
  position: absolute;
  top: 60px;
  left: 20px;
  background: #fff;
  border: 1px solid #ccc;
  border-radius: 6px;
  box-shadow: 0px 4px 8px rgba(0,0,0,0.1);
  z-index: 9999999;
`;

export const SortOption = styled.div`
  padding: 10px 15px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: ${({ active }) => (active ? "#e0f0ff" : "white")}; // active background
  color: ${({ active }) => (active ? "#0077ff" : "#333")}; // active text color
  border-radius: 5px;
  margin: 5px 0;

  &:hover {
    background-color: #f0f0f0;
  }
`;



export const TopInfo = styled.div`
  position: sticky;
  top: 0; /* sticks to top when scrolling */
  text-align: center;
  font-weight: 500;
  padding: 10px 0;
  background-color: white; /* shows when scrolling */
  z-index: 10;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-sizing: border-box;
  gap: 10px; /* space between info and buttons */
  border-bottom: 1px solid #ddd; /* optional separator */
`;
