import styled from "styled-components";

const SelectNum = ({ setError, error, selectNum, setSelectNum }) => {
  const arrayNum = [1, 2, 3, 4, 5, 6];

  const numHandler = (value) => {
    setSelectNum(value);
    setError("");
  };
  return (
    <NumberSelectorContainer>
      <p className="error">{error}</p>
      <div className="flex">
        {arrayNum.map((value, i) => (
          <Box
            isselectNum={value === selectNum}
            key={i}
            onClick={() => numHandler(value)}
          >
            {value}
          </Box>
        ))}
      </div>
      <p>Select Number</p>
    </NumberSelectorContainer>
  );
};

export default SelectNum;

const NumberSelectorContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: end;
  .flex {
    display: flex;
    gap: 24px;
  }
  p {
    font-size: 24px;
    font-weight: 500;
  }
  .error {
    color: red;
  }
`;

const Box = styled.div`
  height: 72px;
  width: 72px;
  border: 1px solid black;
  place-items: center;
  display: grid;
  font-size: 35px;
  font-weight: 700px;
  background-color: ${(props) => (props.isselectNum ? "black" : "white")};

  color: ${(props) => (!props.isselectNum ? "black" : "white")};
`;
