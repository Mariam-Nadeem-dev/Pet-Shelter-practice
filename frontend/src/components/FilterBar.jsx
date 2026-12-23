
const categories = ["All", "Cat", "Dog", "Rabbit", "Bird"];

function FilterBar({ selectedSpecies, onFilterChange }) {
  return (
    <div className="filter-bar">

      {categories.map((species) => (
        <button
          key={species}
          className={
            selectedSpecies === species
              ? "filter-button active"
              : "filter-button"
          }
          onClick={() => onFilterChange(species)}
        >
          {species === "All" ? "All Pets" : species}
        </button>
      ))}

    </div>
  );
}

export default FilterBar;
