
function Hero() {
  return (
    <section id="home" className="hero-section">

      <div className="hero-content">
        <p className="hero-tag">WELCOME TO PET SHELTER</p>

        <h1>
          Every Pet Deserves
          <br />
          A Loving Home.
        </h1>

        <p className="hero-description">
          Every animal deserves love, care and a safe place
          to call home. Meet our adorable pets and find
          your perfect companion.
        </p>

        <a href="#pets" className="hero-button">
          Meet Our Pets
        </a>
      </div>

      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=800"
          alt="Happy dog with its owner"
        />
      </div>

    </section>
  );
}

export default Hero;
