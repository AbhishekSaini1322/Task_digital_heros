/**
 * Mandatory footer with author details.
 */
function Footer() {
  return (
    <footer className="app-footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-info">
            <p className="footer-name">
              <span className="footer-label">Name:</span> Abhishek Saini
            </p>
            <p className="footer-email">
              <span className="footer-label">Email:</span>{' '}
              <a href="mailto:abhisaini17999@gmail.com">abhisaini17999@gmail.com</a>
            </p>
          </div>
          <p className="footer-copy">
            © {new Date().getFullYear()} EMI Calculator. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
