import styled from "styled-components";

const Rules = () => {
  return (
    <RulesContainer>
      <h2>How to play dice game.</h2>
      <div className="text">
        <p>Select any number.</p>
        <p>click on dice images.</p>
        <p>
          After click on dice if slected number is equal to dice number you will
          get same point as dice.
        </p>
        <p>
          if you get wrong guess then 2 point will be deducted from your score.
        </p>
      </div>
    </RulesContainer>
  );
};

export default Rules;

const RulesContainer = styled.div`
  text-transform: uppercase;
  max-width: 800px;
  margin: 0 auto;
  background-color: #fbf1f1;
  margin-top: 40px;
  border-radius: 10px;
  padding: 20px;
  h2 {
    font-size: 24px;
  }
  .text {
    margin-top: 24px;
  }
`;
