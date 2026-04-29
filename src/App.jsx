import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import CreditCardForm from "./components/CreditCardForm";
import RecommendationResult from "./components/RecommendationResult";
import { getCreditCardRecommendation } from "./api/creditCardApi";
import Footer from "./components/Footer";
import heroImage from "./assets/credit-card-hero.png";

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
      <header className="site-header">
        <div className="site-header-top">
          <div className="container header-row">
            <a className="brand-mark" href="#">
              <span className="brand-icon">SC</span>
              <span className="brand-copy">
                <span className="brand-title">Smart Card Recommendation</span>
                <span className="brand-subtitle">
                  Find the best credit card based on your income, credit score,
                  spending style, and rewards preference.
                </span>
              </span>
            </a>
          </div>
        </div>
      </header>

      <main
        className="hero-section"
        style={{ "--hero-image": `url(${heroImage})` }}
      >
        <section className="hero-panel" aria-labelledby="hero-title">
          <div className="container hero-panel-inner">
            <h1 id="hero-title" className="hero-title">
              Smart Credit Card Recommendation
            </h1>
            <div className="hero-rule"></div>
            <p className="hero-subtitle">
              Find the best credit card based on your income, credit score,
              spending style, and rewards preference.
            </p>
          </div>
        </section>

        <div className="container app-container position-relative">
          <div className="row g-4 align-items-start app-content-row">
            <div className="col-lg-5">
              <CreditCardForm onSubmit={handleSubmit} loading={loading} />
            </div>

            <div className="col-lg-7">
              {error && <div className="alert alert-danger shadow-sm">{error}</div>}

              {!result && !loading && (
                <div className="empty-state">
                  {/* <div className="empty-icon">Card</div> */}
                  <h3>Ready to discover your best card?</h3>
                  <p>
                    Enter your details and our recommendation engine will suggest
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
      </main>

      <Footer />
    </div>
  );
}

export default App;
