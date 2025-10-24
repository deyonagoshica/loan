import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [salary, setSalary] = useState("");
  const [existingEmi, setExistingEmi] = useState("");
  const [loanAmount, setLoanAmount] = useState("");
  const [result, setResult] = useState(null);
  const [reason, setReason] = useState("");

  const handleCheckEligibility = () => {
    // Step 1: Validate all inputs
    if (!name || !age || !salary || !existingEmi || !loanAmount) {
      setResult("Not Eligible");
      setReason("Please fill all fields with valid values.");
      return;
    }

    const ageNum = parseFloat(age);
    const salaryNum = parseFloat(salary);
    const existingEmiNum = parseFloat(existingEmi);
    const loanAmountNum = parseFloat(loanAmount);

    if (ageNum < 18 || ageNum > 100 || salaryNum <= 0 || loanAmountNum <= 0) {
      setResult("Not Eligible");
      setReason("Please enter realistic values for all fields.");
      return;
    }

    // Step 2: Apply eligibility rules
    if (ageNum < 21 || ageNum > 60) {
      setResult("Not Eligible");
      setReason("Age should be between 21 and 60.");
      return;
    }

    if (loanAmountNum > 10 * salaryNum) {
      setResult("Not Eligible");
      setReason("Requested loan amount exceeds 10 × Monthly Salary.");
      return;
    }

    // Assuming Proposed EMI = 10% of requested loan
    const proposedEmi = loanAmountNum * 0.1;
    const dti = ((existingEmiNum + proposedEmi) / salaryNum) * 100;

    if (dti > 60) {
      setResult("Not Eligible");
      setReason(`Debt-to-Income Ratio (${dti.toFixed(2)}%) exceeds 60%.`);
      return;
    }

    // Step 3: Passed all checks
    setResult("Eligible");
    setReason("");
  };

  return (
    <div className="container mt-5 p-4 bg-light rounded shadow" style={{ maxWidth: "500px" }}>
      <h2 className="text-center mb-4">🏦 Loan Eligibility Checker</h2>

      <div className="mb-3">
        <label className="form-label">Name:</label>
        <input
          type="text"
          className="form-control"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Age:</label>
        <input
          type="number"
          className="form-control"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          placeholder="Enter your age"
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Monthly Salary (₹):</label>
        <input
          type="number"
          className="form-control"
          value={salary}
          onChange={(e) => setSalary(e.target.value)}
          placeholder="Enter monthly salary"
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Existing EMI / Debts (₹):</label>
        <input
          type="number"
          className="form-control"
          value={existingEmi}
          onChange={(e) => setExistingEmi(e.target.value)}
          placeholder="Enter existing EMI amount"
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Loan Amount Requested (₹):</label>
        <input
          type="number"
          className="form-control"
          value={loanAmount}
          onChange={(e) => setLoanAmount(e.target.value)}
          placeholder="Enter loan amount"
        />
      </div>

      <button className="btn btn-primary w-100" onClick={handleCheckEligibility}>
        Check Loan Eligibility
      </button>

      {result && (
        <div className="mt-4 text-center">
          {result === "Eligible" ? (
            <h4 className="text-success">✅ Eligible for Loan</h4>
          ) : (
            <h4 className="text-danger">❌ Not Eligible</h4>
          )}
          {reason && <p className="text-muted">{reason}</p>}
        </div>
      )}
    </div>
  );
}

export default App;
