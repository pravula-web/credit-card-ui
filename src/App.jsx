import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import CreditCardForm from "./components/CreditCardForm";
import RecommendationResult from "./components/RecommendationResult";
import { getCreditCardRecommendation } from "./api/creditCardApi";
import Footer from "./components/Footer";

function App() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (formData) => {
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await getCreditCardRecommendation(formData);
      setResult(response);
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Please check your API and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-page">
      <div className="bg-shape shape-one"></div>
      <div className="bg-shape shape-two"></div>

      <div className="container app-container position-relative">
        <div className="text-center text-white mb-4">
          <span className="hero-badge">AI Powered</span>
          <h1 className="hero-title mt-3">Smart Credit Card Recommendation</h1>
          <p className="hero-subtitle">
            Find the best credit card based on your income, credit score,
            spending style, and rewards preference.
          </p>
        </div>

        <div className="row g-4 align-items-start">
          <div className="col-lg-5">
            <CreditCardForm onSubmit={handleSubmit} loading={loading} />
          </div>

          <div className="col-lg-7">
            {error && <div className="alert alert-danger shadow-sm">{error}</div>}

            {!result && !loading && (
              <div className="empty-state">
                <div className="empty-icon">💳</div>
                <h3>Ready to discover your best card?</h3>
                <p>
                  Enter your details and our AI recommendation engine will suggest
                  cards that match your profile.
                </p>
              </div>
            )}

            {loading && (
              <div className="loading-card">
                <div className="spinner-border text-primary mb-3" role="status"></div>
                <h4>Analyzing your profile...</h4>
                <p>Checking rewards, fees, spending categories, and eligibility.</p>
              </div>
            )}

            {result && <RecommendationResult result={result} />}
          </div>
        </div>
      </div>
       <Footer />
    </div>
  );
}

export default App;