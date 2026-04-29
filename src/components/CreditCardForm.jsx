import { useState } from "react";

function CreditCardForm({ onSubmit, loading }) {
  const [formData, setFormData] = useState({
    creditScore: "",
    annualIncome: "",
    monthlySpend: "",
    spendingCategory: "Groceries",
    rewardPreference: "Cashback",
    annualFeePreference: "No Annual Fee",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="form-card">
      <div className="form-header">
         <div className="form-title-line">
    <h2>Tell us about you</h2>
    <div className="card-chip">💳</div>
  </div>
          <p>We will match cards to your profile.</p>
        
      </div>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Credit Score</label>
          <input
            type="number"
            name="creditScore"
            className="form-control custom-input"
            placeholder="Example: 720"
            value={formData.creditScore}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Annual Income</label>
          <input
            type="number"
            name="annualIncome"
            className="form-control custom-input"
            placeholder="Example: 95000"
            value={formData.annualIncome}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Monthly Spending</label>
          <input
            type="number"
            name="monthlySpend"
            className="form-control custom-input"
            placeholder="Example: 2500"
            value={formData.monthlySpend}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Top Spending Category</label>
          <select
            name="spendingCategory"
            className="form-select custom-input"
            value={formData.spendingCategory}
            onChange={handleChange}
          >
            <option>Groceries</option>
            <option>Travel</option>
            <option>Dining</option>
            <option>Gas</option>
            <option>Shopping</option>
            <option>Business</option>
          </select>
        </div>

        <div className="mb-3">
          <label className="form-label">Reward Preference</label>
          <select
            name="rewardPreference"
            className="form-select custom-input"
            value={formData.rewardPreference}
            onChange={handleChange}
          >
            <option>Cashback</option>
            <option>Travel Points</option>
            <option>Hotel Rewards</option>
            <option>Airline Miles</option>
            <option>Balance Transfer</option>
          </select>
        </div>

        <div className="mb-4">
          <label className="form-label">Annual Fee Preference</label>
          <select
            name="annualFeePreference"
            className="form-select custom-input"
            value={formData.annualFeePreference}
            onChange={handleChange}
          >
            <option>No Annual Fee</option>
            <option>Low Annual Fee</option>
            <option>Premium Benefits OK</option>
          </select>
        </div>

        <button className="btn recommend-btn w-100" disabled={loading}>
          {loading ? "Finding Best Cards..." : "Get Recommendation"}
        </button>
      </form>
    </div>
  );
}

export default CreditCardForm;