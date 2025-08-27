import { useState } from "react";
import StartGame from "./components/StartGame";
import GamePlay from "./components/GamePlay";

function App() {
  const [isGameStart, setGameStrat] = useState(false);

  const toogleGamePlay = () => {
    setGameStrat((prev) => !prev);
  };

  return (
    <>{isGameStart ? <GamePlay /> : <StartGame toggle={toogleGamePlay} />}</>
  );
}

export default App;
