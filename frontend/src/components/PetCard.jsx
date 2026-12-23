
function PetCard({ pet, onEdit, onDelete, onAdopt }) {
  const arrivalDate = pet.arrival_date || pet.arrivalDate;

  return (
    <article className="pet-card">

      <div className="pet-card-top">
        <span className={`pet-status ${pet.status.toLowerCase()}`}>
          {pet.status}
        </span>

        <span className="pet-species">{pet.species}</span>
      </div>

      <div className="pet-card-icon">
        {pet.species === "Dog" && "🐶"}
        {pet.species === "Cat" && "🐱"}
        {pet.species === "Rabbit" && "🐰"}
        {pet.species === "Bird" && "🐦"}
      </div>

      <div className="pet-card-content">
        <h3>{pet.name}</h3>

        <p className="pet-age">
          {pet.age !== null && pet.age !== undefined
            ? `${pet.age} years old`
            : "Age not specified"}
        </p>

        <p className="pet-date">
          Arrival: {arrivalDate || "Not specified"}
        </p>

        <p className="pet-notes">
          {pet.notes || "Waiting for a loving home."}
        </p>
      </div>

      <div className="pet-card-actions">
        <button
          type="button"
          className="edit-button"
          onClick={() => onEdit(pet)}
        >
          Edit
        </button>

        <button
          type="button"
          className="delete-button"
          onClick={() => onDelete(pet.id)}
        >
          Delete
        </button>

        {pet.status === "Available" && (
          <button
            type="button"
            className="adopt-button"
            onClick={() => onAdopt(pet.id)}
          >
            Adopt
          </button>
        )}
      </div>

    </article>
  );
}

export default PetCard;
