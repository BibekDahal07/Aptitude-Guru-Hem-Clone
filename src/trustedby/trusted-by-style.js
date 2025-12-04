import styled from "styled-components";

export const TrustedByStyle = styled.section`
  width: 100%;
  padding: 60px 0;

  .container {
    max-width: 1600px;
    margin: auto;
    text-align: center;
  }

  .title {
    font-size: 48px;
    font-weight: 600;
    margin-bottom: 40px;
    font-family: "Work Sans", sans-serif;
  }

  .stats {
    display: flex;
    justify-content: space-evenly;
    gap: 2rem;
    flex-wrap: wrap;
  }

  .card {
    width: 260px;
    height: 220px;
    background: #fff;
    border-radius: 20px;
    padding-top: 50px;
    position: relative;
    box-shadow: 0px 5px 15px rgba(0, 0, 0, 0.1);
    font-family: "Work Sans", sans-serif;
    transition: 0.3s ease;
  }
`;
