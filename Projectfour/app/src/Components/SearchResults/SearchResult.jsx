import styled from "styled-components";
import { BASE_URL, Button, Container } from "../../App";
import { PiCurrencyInrBold } from "react-icons/pi";

const SearchResult = ({ data: foods }) => {
  return (
    <FoodContainer>
      <Container>
        <FoodCards>
          {foods?.map(({ name, image, text, price }) => (
            <FoodCard key={name}>
              <div className="food_image">
                <img src={BASE_URL + image} alt="" />
              </div>
              <div className="food_info">
                <div className="info">
                  <h3>{name}</h3>
                  <p>{text}</p>
                </div>
                <Button>
                  <span
                    style={{ fontSize: "inherit", verticalAlign: "middle" }}
                  >
                    <PiCurrencyInrBold />
                  </span>
                  {price.toFixed(2)}
                </Button>
              </div>
            </FoodCard>
          ))}
        </FoodCards>
      </Container>
    </FoodContainer>
  );
};

export default SearchResult;

const FoodContainer = styled.section`
  min-height: calc(100vh - 220px);
  background-image: url("/bg.png");
  background-size: cover;
  padding: 20px;
  justify-content: center;
`;

const FoodCards = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 20px;
  display: flex;
  flex-wrap: wrap;
  column-gap: 20px;
  padding-top: 80px;
  align-items: center;
  justify-content: center;
`;

const FoodCard = styled.div`
  justify-content: center;
  width: 340px;
  height: 167px;
  border: 0.66px solid white;
  border-image-source: radial-gradient(
      80.69% 208.78% at 108.28% 112.58%,
      #eabfff 0%,
      rgba(135, 38, 183, 0) 100%
    ),
    radial-gradient(
      80.38% 222.5% at -13.75% -12.36%,
      #98f9ff 0%,
      rgba(255, 255, 255, 0) 100%
    );
  background: radial-gradient(
    90.16% 143.01% at 15.32% 21.04%,
    rgba(165, 239, 255, 0.2) 0%,
    rgba(110, 191, 244, 0.0447917) 77.08%,
    rgba(70, 144, 213, 0) 100%
  );
  background-blend-mode: overlay, normal;
  backdrop-filter: blur(13.1842px);
  border-radius: 20px;

  display: flex;
  padding: 8px;
  gap: 12px;

  .food_image {
    flex-shrink: 0;
    width: 140px;
    height: 100%;
    overflow: hidden;
    border-radius: 16px;
    position: relative;
    width: 120px;
    height: 120px;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      border-radius: 5px;
      position: relative;
      z-index: 1;
    }
  }

  .food_image::before {
    content: "";
    position: absolute;
    inset: 0;
    background: inherit; /* will match parent's background */
    background-image: inherit;
    filter: blur(10px);
    transform: scale(1.6);
    z-index: 0;
    border-radius: 50%;
  }
  .food_info {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: flex-end;

    .info {
      align-self: flex-start;
      h3 {
        margin-top: 8px;
        font-size: 16px;
        font-weight: 500;
      }
      p {
        margin-top: 4px;
        font-size: 12px;
        font-weight: 200;
      }
    }

    button {
      font-size: 12px;
      padding: 4px 10px;
      display: flex;
      align-items: center;
      gap: 2px;
      border-radius: 6px;
    }
  }
`;
