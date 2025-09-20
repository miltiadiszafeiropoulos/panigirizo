import styled from "styled-components";

export const MapControlsContainer = styled.div`
  position: absolute;
  top: 20px;
  right: 10px;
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
    min-width: 60px;

    &:hover {
      background: ${(props) => props.theme.global.buttonHover};
    }

    svg {
      vertical-align: middle;
    }
  }
`;

// Dropdown wrapper
export const LanguageDropdown = styled.div`
  position: relative;
  width: 100%;
`;

// Button that shows current language
export const DropdownButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 6px 10px;
  border-box: box-sizing;
  background: white;
  border: 1px solid ${(props) => props.theme.global.border};
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  gap: 6px;

  &:hover {
    background: ${(props) => props.theme.global.buttonHover};
  }

  span:first-child {
    font-size: 18px; /* make flag bigger */
  }

  svg {
    margin-left: auto;
  }
`;

// Dropdown menu with scroll for more than 4 items | languages
export const DropdownMenu = styled.div`
  position: absolute;
  top: 100%;
  right: 0;
  margin-top: 4px;
  background: white;
  border: 1px solid ${(props) => props.theme.global.border};
  border-radius: 6px;
  min-width: 140px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
  z-index: 1001;

  /* Show max 4 items and scroll if more */
  max-height: calc(4 * 38px); /* 4 items x 38px approx item height */
  overflow-y: auto;

  /* Optional: smooth scrolling */
  scrollbar-width: thin;
  scrollbar-color: rgba(0,0,0,0.3) transparent;

  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-thumb {
    background-color: rgba(0,0,0,0.3);
    border-radius: 3px;
  }

  &::-webkit-scrollbar-track {
    background: transparent;
  }
`;

// Each dropdown item
export const DropdownItem = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 10px;
  cursor: pointer;
  font-size: 14px;
  border-bottom: 1px solid #00000027;

  &:hover {
    background: ${(props) => props.theme.global.buttonHover};
  }

  span:first-child {
    font-size: 18px; /* make flag bigger */
  }
  &:last-child {
    border-bottom: none;
  }
`;
