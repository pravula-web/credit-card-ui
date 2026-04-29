import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

const rewardTypeMap = {
  Cashback: "cashback",
  "Travel Points": "travel",
  "Hotel Rewards": "travel",
  "Airline Miles": "travel",
  "Balance Transfer": "cashback",
};

const annualFeeLimitMap = {
  "No Annual Fee": 0,
  "Low Annual Fee": 100,
  "Premium Benefits OK": 500,
};

const spendingCategoryMap = {
  Groceries: "groceries",
  Travel: "travel",
  Dining: "dining",
  Gas: "gas",
  Shopping: "online_shopping",
  Business: "online_shopping",
};

export const getCreditCardRecommendation = async (formData) => {
  const selectedCategory =
    spendingCategoryMap[formData.spendingCategory] || "groceries";

  const monthlySpend = Number(formData.monthlySpend || 0);

  const spending = {
    dining: 0,
    gas: 0,
    groceries: 0,
    online_shopping: 0,
    travel: 0,
  };

  spending[selectedCategory] = monthlySpend;

  const payload = {
    annual_fee_limit:
      annualFeeLimitMap[formData.annualFeePreference] ?? 100,

    credit_score: Number(formData.creditScore),

    preferred_reward_type:
      rewardTypeMap[formData.rewardPreference] || "cashback",

    prioritize_welcome_bonus: false,

    spending,
  };

  console.log("Recommendation API payload:", payload);

  const response = await axios.post(
    `${API_BASE_URL}/api/recommendations`,
    payload
  );

  return response.data;
};