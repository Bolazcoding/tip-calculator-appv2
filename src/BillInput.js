import dollarImg from "./images/icon-dollar.svg";
import personImg from "./images/icon-person.svg";
import BillOutput from "./BillOutput";

export default function BillInput({
  bill,
  updateBill,
  tipPercent,
  updateTipPercentage,
  noOfPeople,
  updateNoOfPeople,
  reset,
}) {
  //   console.log(bill, noOfPeople, tipPercent);
  const billNumber = Number(bill);
  const tipPercentage = Number(tipPercent);
  const peopleNumber = Number(noOfPeople);
  return (
    <>
      <div className="bill-container">
        <p className="bill-text">Bill</p>
        <div className="input_container bill">
          <input
            id="bill-input"
            type="number"
            className="input"
            placeholder="0"
            value={bill}
            onChange={updateBill}
          />
          <img src={dollarImg} className="input_img" alt="dollar-icon" />
        </div>

        <p className="selectTip">Select Tip %</p>
        <div
          className="tip-grid"
          value={tipPercent}
          onClick={updateTipPercentage}
        >
          <button className="tip-btn" type="submit" value="5">
            5%
          </button>
          <button className="tip-btn" type="submit" value="10">
            10%
          </button>
          <button className="tip-btn" type="submit" value="15">
            15%
          </button>
          <button className="tip-btn" type="submit" value="25">
            25%
          </button>
          <button className="tip-btn" type="submit" value="50">
            50%
          </button>

          <input
            className="tip-btn btn-custom"
            type="number"
            placeholder="Custom"
            value={tipPercent}
            onChange={updateTipPercentage}
          />
        </div>
        <div className="numContainer">
          <p className="numPeople">Number of People</p>
          {peopleNumber < 0 ? (
            <p className="numZero numZ">Can't be zero</p>
          ) : (
            ""
          )}
        </div>
        <div className="input_container">
          <input
            type="number"
            id="bill-number"
            className="input"
            placeholder="0"
            value={noOfPeople}
            onChange={updateNoOfPeople}
          />
          <img src={personImg} className="input_img" alt="icon" />
        </div>
      </div>
      <BillOutput
        bill={billNumber}
        tipPercent={tipPercentage}
        noOfPeople={peopleNumber}
        reset={reset}
      />
    </>
  );
}
