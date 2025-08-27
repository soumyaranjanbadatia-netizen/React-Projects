import styled from "styled-components";

const RollDice = ({ currentDice, rollDice }) => {
  return (
    <DiceContainer>
      <div className="dice_roll" onClick={rollDice}>
        <img src={`/images/dice_${currentDice}.png`} alt="dice_1 image" />
      </div>
      <p>Click on Dice to roll</p>
    </DiceContainer>
  );
};

export default RollDice;

const DiceContainer = styled.div`
  display: flex;
  align-items: center;
  flex-direction: column;
  margin-top: 48px;
  p {
    font-size: 24px;
    font-weight: 600;
  }
  .dice_roll {
    cursor: pointer;
  }
`;
