import styled from "styled-components";

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const Label = styled.label`
  font-size: 0.9rem;
  margin-bottom: 2px;
`;

export const InputWrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  border: 1px solid ${({ theme }) => theme.global.border};
  border-radius: 2px;

  .react-datepicker-wrapper {
    width: 100%;
    border: 1px solid ${({ theme }) => theme.global.border};
    border-radius: 4px;
    background-color: white;
  }

  .react-datepicker__close-icon::after{
   background:${({ theme }) => theme.global.tertiary};
  }

  .custom-date-input {
    box-sizing: border-box;
    font-size: 0.9rem;
    width: 100%;
    border: none;
    outline: none;
    box-shadow: none;

    &:focus {
      border: none;
      outline: none;
      box-shadow: none;
    }
  }

  .calendar-icon {
    position: absolute;
    right: 10px;
    color: ${({ theme }) => theme.global.tertiary};
    pointer-events: none;
    font-size: 1.1rem;
  }
`;

export const CalendarIcon = styled.div`
  margin-left: 8px;
  margin-right: 8px;
  color: ${({ theme }) => theme.global.tertiary};
  display: flex;
  align-items: center;
`;

export const DateText = styled.span`
  flex: 1;
  font-size: 0.9rem;
  color: ${({ $hasValue }) => ($hasValue ? "#000" : "#aaa")};
`;

export const HiddenInput = styled.input`
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  cursor: pointer;
`;

export const ClearButton = styled.button`
  position: absolute;
  right: 28px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  color: ${({ theme }) => theme.global.tertiary};
  font-size: 1rem;
  cursor: pointer;
  padding: 0;

  &:hover {
    opacity: 0.9;
  }
`;
