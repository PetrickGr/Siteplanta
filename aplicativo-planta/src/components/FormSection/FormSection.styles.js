 import styled from 'styled-components';

export const Section = styled.section`
  min-height: 100vh;
  background: #f7f7f7;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 40px 20px;
`;

export const Form = styled.form`
  background: #fff;
  padding: 32px 24px;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.07);
  display: flex;
  flex-direction: column;
  gap: 20px;
  max-width: 400px;
  width: 100%;
`;

export const Label = styled.label`
  font-size: 1rem;
  margin-bottom: 8px;
  font-weight: 500;
`;

export const Input = styled.input`
  padding: 12px;
  border-radius: 20px;
  border: 1px solid #bbb;
  font-size: 1rem;
  width: 100%;
  &:focus {
    border-color: #ff6a00;
    outline: none;
  }
`;

export const ErrorMsg = styled.span`
  color: #d32f2f;
  font-size: 0.9rem;
`;

export const SubmitBtn = styled.button`
  background: #ff6a00;
  color: #fff;
  font-size: 1.1rem;
  padding: 14px 0;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  margin-top: 10px;
  transition: background 0.2s;
  &:hover, &:focus {
    background: #e65c00;
    outline: none;
  }
`;