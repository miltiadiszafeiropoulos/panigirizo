import styled from "styled-components";

/* Leaflet bottom center wrapper */
export const LeafletBottomCenter = styled.div`
  position: fixed;
  cursor: default;
  bottom: 10px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 999;
  box-sizing: border-box;
  display: flex;
  align-items: center; /* keep search and filter aligned */
  @media screen and (max-width: 768px) {
    left: 10px;
    right: 10px;
    bottom: 10px;
    transform: none;
    justify-content: flex-start;

    gap: 10px; /* spacing between search and filter buttons */
  }
`;

/* Wrapper around search box */
export const SearchWrapper = styled.div`
  position: relative;
  width: 550px;

  @media screen and (max-width: 768px) {
    width: 100%;
  }
`;

/* Main search box */
export const SearchBox = styled.div`
  display: flex;
  align-items: center;
  background: ${({ theme }) => theme.global.quaternary};
  border-radius: 25px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
  box-sizing: border-box;
  width: 100%;
  padding: 0px 0px;
  height: 50px; /* <- set the height */
  overflow: hidden; /* prevent buttons from pushing out */

  @media (max-width: 768px) {
    height: 40px;
    border-radius: 25px;
  }
`;

/* Input field */
export const SearchInput = styled.input`
  border: none;
  outline: none;
  flex: 1 1 auto;
  font-size: 16px;
  min-width: 0;
  height: 100%;
  cursor: text;
  box-sizing: border-box;
  padding-left: 12px;
  border-radius: 25px;
`;

/* Toggle button (switch festival/location) */
export const ToggleButton = styled.button`
  flex-shrink: 0; /* do not shrink */
  width: 130px;
  height: 100%;
  border-radius: 25px 0px 0px 25px;
  background: ${({ theme }) => theme.global.primary};
  color: white;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
`;

/* Suggestions dropdown */
export const SuggestionsBox = styled.div`
  position: absolute;
  bottom: 45px;
  left: 0;
  right: 0;
  background: white;
  border: 1px solid ${({ theme }) => theme.global.border};
  border-radius: 5px;
  z-index: 10000;
  max-height: 150px;
  overflow-y: auto;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
  -webkit-overflow-scrolling: touch; /* smooth scroll on iOS */
`;

/* Individual suggestion item */
export const SuggestionItem = styled.div`
  padding: 5px 10px;
  cursor: pointer;
  border-bottom: 1px solid ${({ theme }) => theme.global.border};
  font-size: 14px;
  &:hover {
    opacity: 0.9;
  }
`;

export const DropdownTop = styled.div`
  position: absolute;
  bottom: 55px; /* above ToggleButton */
  left: 0;
  background: white;
  border: 1px solid ${({ theme }) => theme.global.border};
  border-radius: 5px;
  padding: 5px 10px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
  z-index: 99999;

  label {
    display: flex;
    align-items: center;
    gap: 5px;
    cursor: pointer;
    font-size: 15px;
    padding: 5px 0;

    /* Add bottom border except last label */
    &:not(:last-child) {
      border-bottom: 1px solid ${({ theme }) => theme.global.border};
    }

    input {
      margin-left: auto;
      cursor: pointer;
      border-radius: 25px;
    }
  }
`;
