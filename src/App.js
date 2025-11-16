import { useState } from "react";
import "./App.css";
import BillInput from "./BillInput";

export default function App() {
  const [bill, setBill] = useState(null);
  const [tipPercent, setTipPercent] = useState("");
  const [noOfPeople, setNoOfPeople] = useState(null);

  function addBill(e) {
    setBill(e.target.value);
  }

  function tipPercentage(e) {
    setTipPercent(e.target.value);
  }

  function numOfPeople(e) {
    setNoOfPeople(e.target.value);
  }

  function reset() {
    setBill("0");
    setTipPercent("");
    setNoOfPeople("0");
  }

  return (
    <main>
      <h1 className="head-text">
        spli <br />
        tter
      </h1>
      <div className="container">
        <BillInput
          bill={bill}
          updateBill={addBill}
          tipPercent={tipPercent}
          updateTipPercentage={tipPercentage}
          noOfPeople={noOfPeople}
          updateNoOfPeople={numOfPeople}
          reset={reset}
        />
      </div>
      ;
    </main>
  );
}
