import { useState } from "react";

function App() {
  const [letter, setLetter] = useState("");
  const [result, setResult] = useState("");

  const checkLetter = () => {
    let ch = letter.toLowerCase();

    if (letter.length !== 1) {
      setResult("Please enter a single character");
    } else if ("aeiou".includes(ch)) {
      setResult("It is a Vowel");
    } else {
      setResult("It is a Consonant");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Vowel and Consonant Checker</h1>

      <input
        type="text"
        placeholder="Enter a character"
        value={letter}
        onChange={(e) => setLetter(e.target.value)}
      />

      <br />
      <br />

      <button onClick={checkLetter}>Check</button>

      <h2>{result}</h2>
    </div>
  );
}

export default App;