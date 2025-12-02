import styled from "styled-components";
export const Regstyle = styled.div`
  background-color: #f3f4f6;
  width: 98%;
  min-height: 85vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 16px;

  form {
    background-color: #ffffff;
    width: 100%;
    max-width: 520px;
    margin: 0;
    padding: 28px;
    border: 1px solid #e5e7eb;
    border-radius: 12px;
    box-shadow: 0 6px 18px rgba(13, 17, 23, 0.06);
  }

  h1 {
    color: #111827;
    font-size: 22px;
    font-weight: 700;
    margin: 0 0 12px 0;
    text-align: center;
  }

  label {
    display: block;
    font-size: 14px;
    font-weight: 600;
    margin-top: 12px;
    margin-bottom: 6px;
  }

  input,
  textarea,
  select {
    border-radius: 8px;
    height: 40px;
    width: 100%;
    padding: 8px 12px;
    border: 1px solid #d1d5db;
    box-sizing: border-box;
    font-size: 14px;
  }

  textarea {
    height: auto;
    min-height: 88px;
    padding-top: 10px;
    padding-bottom: 10px;
  }

  .form-row {
    display: flex;
    gap: 12px;
  }
  .form-row .half {
    flex: 1;
  }

  button {
    margin-top: 16px;
    width: 100%;
    background: #0369a1;
    color: #ffffff;
    border: none;
    padding: 12px 14px;
    border-radius: 8px;
    cursor: pointer;
    font-weight: 700;
    font-size: 14px;
  }

  button:hover {
    background: #035277;
  }
`;
