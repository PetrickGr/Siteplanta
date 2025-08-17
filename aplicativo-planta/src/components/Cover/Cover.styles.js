import styled from 'styled-components';

export const Section = styled.section`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background: #262626;
  color: #fff;
  padding: 40px 20px;
`;

export const VideoWrapper = styled.div`
  max-width: 600px;
  width: 100%;
  margin-bottom: 32px;
`;

export const BuyButton = styled.button`
  background: #ff6a00;
  color: #fff;
  font-size: 1.25rem;
  padding: 16px 40px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  transition: background 0.2s;
  box-shadow: 0 2px 8px rgba(0,0,0,0.12);
  &:hover, &:focus {
    background: #e65c00;
    outline: none;
  }
`;