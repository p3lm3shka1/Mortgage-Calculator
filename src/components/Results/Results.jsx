import "./Results.scss";

import illustrationEmpty from "../../assets/images/illustration-empty.svg";

const Results = ({ results }) => {
  const formatCurrency = (num) => {
    return "£" + num.toFixed(2).replace(/(?=(\d{3})+(?!\d))/g, ",");
  };

  return (
    <div className="results">
      {!results ? (
        <div className="results__empty">
          <img
            src={illustrationEmpty}
            alt="illustration"
            className="results__illustration"
          />
          <h2 className="results__empty-title">Results shown here</h2>
          <p className="results__empty-text">
            Complete the form and click "calculate repayments" to see what your
            monthly repayments would be.
          </p>
        </div>
      ) : (
        <div className="results__completed">
          <h2 className="results__title">Your results</h2>
          <p className="results__description">
            Your results are shown below based on the information you provided.
            To adjust the results, edit the form and click "calculate
            repayments" again.
          </p>
          <div className="results__card">
            <p className="results__label">Your monthly repayments</p>
            <p className="results__monthly">
              {formatCurrency(results.monthly)}
            </p>
            <hr className="results__divider" />
            <p className="results__label">Total you'll repay over the term</p>
            <p className="results__total">{formatCurrency(results.total)}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Results;
