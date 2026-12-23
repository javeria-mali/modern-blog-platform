
function Footer() {
  return (
    <footer className="footer" id="about">
      <div className="footer-top">
        <div className="footer-brand">
          <h2>THE DAILY JOURNAL<span>.</span></h2>
          <p>
            A space for thoughtful stories,
            fresh ideas and curious minds.
          </p>
        </div>

        <div className="footer-links">
          <h4>EXPLORE</h4>
          <a href="#home">Home</a>
          <a href="#stories">Stories</a>
          <a href="#newsletter">Newsletter</a>
        </div>

        <div className="footer-links">
          <h4>FOLLOW US</h4>
          <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram ↗</a>
          <a href="https://www.pinterest.com/" target="_blank" rel="noreferrer">Pinterest ↗</a>
          <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 The Daily Journal. All rights reserved.</p>
        <p>Made with love for curious minds.</p>
      </div>
    </footer>
  );
}

export default Footer;
