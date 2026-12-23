
function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-logo">
        THE DAILY JOURNAL<span>.</span>
      </div>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#stories">Stories</a>
        <a href="#about">About</a>
        <a href="#newsletter">Newsletter</a>
      </div>

      <button className="subscribe-btn">
        Subscribe ↗
      </button>
    </nav>
  );
}

export default Navbar;
