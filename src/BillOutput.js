export default function BillOutput({ bill, tipPercent, noOfPeople, reset }) {
  let tipAmount = 0;
  tipAmount = (tipPercent / 100) * bill;
  let totalTipAmount = tipAmount / noOfPeople;
  //   console.log(tipAmount);

  let totalAmount = bill + tipAmount;
  let amountPerPerson = totalAmount / noOfPeople;

  return (
    <div className="bill-calculator">
      <div className="tip-container tip-amount-container">
        <div className="tip">
          <p className="tip-text">Tip Amount</p>
          <p className="person">/ person</p>
        </div>
        <h2 className="tip-amount amountPerPerson">
          {bill && tipPercent && noOfPeople > 0
            ? `$${totalTipAmount.toFixed(2)}`
            : "$0.00"}
        </h2>
      </div>

      <div className="tip-container tip-total-container">
        <div className="tip">
          <p className="tip-text">Total</p>
          <p className="person">/ person</p>
        </div>
        <h2 className="tip-amount tip-total">
          {bill && tipPercent && noOfPeople > 0
            ? `$${amountPerPerson.toFixed(2)}`
            : "$0.00"}
        </h2>
      </div>

      <button className="reset" type="reset" onClick={reset}>
        reset
      </button>
    </div>
  );
}
