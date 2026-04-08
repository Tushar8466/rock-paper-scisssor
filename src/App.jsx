import React, { useState } from "react";

function App() {
  const [userChoice, setUserChoice] = useState(null);
  const [computerChoice, setComputerChoice] = useState(null);
  const [userScore, setUserScore] = useState(0);
  const [computerScore, setComputerScore] = useState(0);
  const [result, setResult] = useState("Let's Play!");

  const choices = ["rock", "paper", "scissors"];

  const handleClick = (value) => {
    const computerVal = choices[Math.floor(Math.random() * 3)];
    setUserChoice(value);
    setComputerChoice(computerVal);
    determineWinner(value, computerVal);
  };

  const determineWinner = (user, computer) => {
    if (user === computer) {
      setResult("It's a tie!");
    } else if (
      (user === "rock" && computer === "scissors") ||
      (user === "paper" && computer === "rock") ||
      (user === "scissors" && computer === "paper")
    ) {
      setResult("You Win!");
      setUserScore((prev) => prev + 1);
    } else {
      setResult("Computer Wins!");
      setComputerScore((prev) => prev + 1);
    }
  };

  return (
    <div
      style={{ textAlign: "center", marginTop: "50px", fontFamily: "Arial" }}
    >
      <h1>
        {computerScore} : {userScore}
      </h1>
      <p>Computer : User</p>

      <div style={{ margin: "20px" }}>
        <h2>{result}</h2>
        <p>User chose: {userChoice}</p>
        <p>Computer chose: {computerChoice}</p>
      </div>

      <div>
        {choices.map((choice) => (
          <button
            key={choice}
            onClick={() => handleClick(choice)}
            style={{
              margin: "10px",
              padding: "10px 20px",
              fontSize: "16px",
              cursor: "pointer",
            }}
          >
            {choice.toUpperCase()}
          </button>
        ))}
      </div>

      <button
        onClick={() => {
          setUserScore(0);
          setComputerScore(0);
          setResult("Let's Play!");
          setUserChoice(null);
          setComputerChoice(null);
        }}
        style={{ marginTop: "30px", padding: "5px 15px" }}
      >
        Reset Game
      </button>
    </div>
  );
}

export default App;
