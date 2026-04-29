function Footer() {
  return (
    <footer className="app-footer">
      <div className="container">
        <div className="row gy-4">
          <div className="col-lg-4">
            <h4 className="footer-logo">SmartCard AI</h4>
            <p className="footer-text">
              AI-powered credit card recommendations based on your spending
              profile, rewards preference, and financial goals.
            </p>
          </div>

          <div className="col-lg-2 col-md-4">
            <h6 className="footer-title">Company</h6>
            <ul className="footer-links">
              <li><a href="#">About Us</a></li>
              <li><a href="#">Contact</a></li>
              <li><a href="#">Partner With Us</a></li>
            </ul>
          </div>

          <div className="col-lg-3 col-md-4">
            <h6 className="footer-title">Legal</h6>
            <ul className="footer-links">
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms of Use</a></li>
              <li><a href="#">Affiliate Disclosure</a></li>
            </ul>
          </div>

          <div className="col-lg-3 col-md-4">
            <h6 className="footer-title">Important Disclaimer</h6>
            <p className="footer-text small">
              SmartCard AI is not a bank, lender, or financial advisor.
              Recommendations are for informational purposes only and do not
              guarantee credit card approval.
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} SmartCard AI. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;