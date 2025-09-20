import styled from "styled-components";
import { Link } from "react-router-dom";

export const NotFoundContainer = styled.div`
  height: 100vh;
  width: 100vw;
  /* Overlay with semi-transparent black on top of your image */
  background-image: 
    linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)),
    url('/festival.jpg'); // replace with your festival image path
  background-size: cover;
  background-position: center;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  color: #fff;
`;


export const NotFoundTitle = styled.h1`
  font-size: 6rem;
  margin-bottom: 1rem;
  text-shadow: 2px 2px 8px rgba(0,0,0,0.7);
`;

export const NotFoundText = styled.p`
  font-size: 1.5rem;
  margin-bottom: 2rem;
  text-shadow: 1px 1px 6px rgba(0,0,0,0.6);
`;

export const HomeButton = styled(Link)`
  padding: 0.75rem 2rem;
  font-size: 1.2rem;
  color: #fff;
  background-color: #ff6b6b;
  border: none;
  border-radius: 8px;
  text-decoration: none;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;

  &:hover {
    background-color: #ff8787;
  }
`;
