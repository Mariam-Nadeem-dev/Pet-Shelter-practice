
function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-container">

        <a href="#home" className="navbar-logo">
          <span className="logo-icon">🐾</span>
          <span>Pet Shelter</span>
        </a>

        <nav className="navbar-links">
          <a href="#home">Home</a>
          <a href="#pets">Our Pets</a>
          <a href="#about">About</a>
        </nav>

        <a href="#pets" className="navbar-button">
          Find a Pet
        </a>

      </div>
    </header>
  );
}

export default Navbar;
