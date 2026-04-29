function RecommendationResult({ result }) {
  const recommendations = result?.recommendations || [];

  const formatCurrency = (value) => {
    if (value === undefined || value === null) return "N/A";

    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(value);
  };

  const formatPercent = (value) => {
    if (value === undefined || value === null) return "N/A";
    return `${value}%`;
  };

  if (!recommendations.length) {
    return (
      <div className="empty-state">
        <div className="empty-icon">💳</div>
        <h3>No recommendations found</h3>
        <p>Try adjusting your credit score, spending, or annual fee preference.</p>
      </div>
    );
  }

  return (
    <div className="result-wrapper">
      <div className="result-title-card">
        <span className="result-badge">Top Matches</span>
        <h2>Your Recommended Credit Cards</h2>
        <p>
          We evaluated {result.total_cards_evaluated || recommendations.length} cards
          for your credit score of {result.user_credit_score || "N/A"}.
        </p>
      </div>

      <div className="row g-4">
        {recommendations.map((item, index) => {
          const card = item.card || {};

          return (
            <div className="col-lg-12" key={card.id || index}>
              <div className="recommendation-card detailed-card">
                <div className="credit-card-visual">
                  <div>
                    <p className="small mb-1">#{index + 1} Recommended Card</p>
                    <h4>{card.card_name}</h4>
                    <p className="issuer-text">{card.issuer}</p>
                  </div>

                  <div className="card-network">
                    {card.network || card.card_network || card.issuer || "Card"}
                  </div>
                </div>

                <div className="card-details">
                  <div className="summary-grid">
                    <div className="summary-box">
                      <span>Match Score</span>
                      <strong>{formatPercent(item.score)}</strong>
                    </div>

                    <div className="summary-box">
                      <span>Estimated Annual Value</span>
                      <strong>{formatCurrency(item.estimated_annual_reward_value)}</strong>
                    </div>

                    <div className="summary-box">
                      <span>Annual Fee</span>
                      <strong>{formatCurrency(card.annual_fee)}</strong>
                    </div>

                    <div className="summary-box">
                      <span>Credit Score Range</span>
                      <strong>
                        {card.credit_score_min} - {card.credit_score_max}
                      </strong>
                    </div>
                  </div>

                  <div className="section-box">
                    <h5>Why this card?</h5>
                    <p>{item.reason}</p>
                  </div>

                  <div className="section-box ai-box">
                    <h5>Recommendation Explanation</h5>
                    <p>{item.ai_explanation}</p>
                  </div>

                  <div className="section-box">
                    <h5>Reward Categories</h5>
                    <div className="category-list">
                      {card.categories?.map((category, categoryIndex) => (
                        <div className="category-pill" key={categoryIndex}>
                          <span>{category.category}</span>
                          <strong>{category.rate}% back</strong>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="section-box">
                    <h5>Welcome Bonus</h5>
                    <p>{card.welcome_bonus}</p>
                    <div className="bonus-value">
                      Bonus Value: {formatCurrency(card.welcome_bonus_value)}
                    </div>
                  </div>

                  <div className="pros-cons-grid">
                    <div className="pros-box">
                      <h5>Pros</h5>
                      <ul>
                        {item.pros?.map((pro, proIndex) => (
                          <li key={proIndex}>{pro}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="cons-box">
                      <h5>Cons</h5>
                      <ul>
                        {item.cons?.map((con, conIndex) => (
                          <li key={conIndex}>{con}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="details-footer">
                    <span>Reward Type: {card.reward_type}</span>
                    <span>Card ID: {card.id}</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {result.disclaimer && (
        <div className="disclaimer-box">
          <strong>Disclaimer:</strong> {result.disclaimer}
        </div>
      )}
    </div>
  );
}

export default RecommendationResult;