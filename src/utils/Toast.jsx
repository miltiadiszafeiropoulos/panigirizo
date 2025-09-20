// Toast.jsx
import React, { useEffect } from "react";
import styled, { keyframes, css } from "styled-components";
import { FiCheckCircle, FiInfo, FiAlertTriangle, FiXCircle } from "react-icons/fi";

const slideIn = keyframes`
  from { transform: translateY(-50px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
`;

const toastColors = {
  success: "#43a047",
  info: "#1e88e5",
  warning: "#f9a825",
  error: "#e53935",
};

const ToastWrapper = styled.div`
  display: flex;
  align-items: center;
  position: fixed !important;
  top: 20px !important;
  left: 50% !important;
  transform: translateX(-50%) !important;
  width: fit-content;
  max-width: 90%;
  box-sizing: border-box;
  text-align: center;
  background: ${({ type }) => toastColors[type] || "#333"};
  color: white;
  padding: 12px 20px;
  border-radius: 8px;
  box-shadow: 0 3px 6px rgba(0, 0, 0, 0.2);
  font-weight: bold;
  z-index: 9999;
  animation: ${slideIn} 0.3s ease-out forwards;
  @media (max-width:768px){
    width: 90% !important;
  }

  ${({ type }) =>
    type === "warning" &&
    css`
      color: black;
    `}
`;

const IconWrapper = styled.span`
  margin-right: 10px;
  display: flex;
  align-items: center;
`;

const iconMap = {
  success: <FiCheckCircle size={20} />,
  info: <FiInfo size={20} />,
  warning: <FiAlertTriangle size={20} />,
  error: <FiXCircle size={20} />,
};

export function Toast({ message, type = "info", onClose, duration = 3000 }) {
  useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [onClose, duration]);

  return (
    <ToastWrapper type={type}>
      <IconWrapper>{iconMap[type]}</IconWrapper>
      {message}
    </ToastWrapper>
  );
}
