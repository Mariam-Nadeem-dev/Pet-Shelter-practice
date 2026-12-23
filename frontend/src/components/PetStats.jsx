
function PetStats({ stats }) {
  return (
    <section className="stats-section">

      <div className="stats-heading">
        <p>OUR SHELTER</p>
        <h2>Making a Difference Together</h2>
        <span>Every adoption makes a difference.</span>
      </div>

      <div className="stats-container">

        <div className="stat-card">
          <div className="stat-icon">🐾</div>
          <h3>{stats.total}</h3>
          <p>Total Pets</p>
        </div>

        <div className="stat-card">
          <div className="stat-icon">🏡</div>
          <h3>{stats.available}</h3>
          <p>Available for Adoption</p>
        </div>

        <div className="stat-card">
          <div className="stat-icon">❤️</div>
          <h3>{stats.adopted}</h3>
          <p>Happy Adoptions</p>
        </div>

      </div>
    </section>
  );
}

export default PetStats;
