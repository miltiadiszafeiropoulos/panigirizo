import styled from "styled-components";


/* Wrapper around search box */
export const SearchWrapper = styled.div`
  position: fixed;
  bottom: 10px;
  left: 50%;
  transform: translateX(-50%);  /* <-- center horizontally */
  width: 550px;
  box-sizing: border-box;
  @media screen and (max-width: 768px) {
    width: 100%;
    bottom: 10px;
    padding: 0 10px;     /* keep 10px spacing */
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
  height: 45px; /* <- set the height */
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