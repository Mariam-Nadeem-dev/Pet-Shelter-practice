
import { useState, useEffect } from "react";

function PetForm({ pet, onSubmit, onCancel, loading }) {
  const [formData, setFormData] = useState({
    name: "",
    species: "Dog",
    age: "",
    arrivalDate: "",
    notes: "",
  });

  useEffect(() => {
    if (pet) {
      const savedDate = pet.arrival_date || pet.arrivalDate || "";

      setFormData({
        name: pet.name || "",
        species: pet.species || "Dog",
        age: pet.age ?? "",
        arrivalDate: savedDate ? savedDate.substring(0, 10) : "",
        notes: pet.notes || "",
      });
    } else {
      setFormData({
        name: "",
        species: "Dog",
        age: "",
        arrivalDate: "",
        notes: "",
      });
    }
  }, [pet]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    onSubmit({
      ...formData,
      age: formData.age === "" ? null : Number(formData.age),
      arrivalDate: formData.arrivalDate || null,
    });
  };

  return (
    <form className="pet-form" onSubmit={handleSubmit}>

      <div className="form-heading">
        <h2>{pet ? "Edit Pet Details" : "Add a New Pet"}</h2>
        <p>Enter the pet's information below.</p>
      </div>

      <label>Pet Name</label>
      <input
        type="text"
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="Enter pet name"
        required
      />

      <label>Species</label>
      <select
        name="species"
        value={formData.species}
        onChange={handleChange}
        required
      >
        <option value="Cat">Cat</option>
        <option value="Dog">Dog</option>
        <option value="Rabbit">Rabbit</option>
        <option value="Bird">Bird</option>
      </select>

      <label>Age</label>
      <input
        type="number"
        name="age"
        value={formData.age}
        onChange={handleChange}
        min="0"
        max="30"
        placeholder="Enter age"
      />

      <label>Arrival Date</label>
      <input
        type="date"
        name="arrivalDate"
        value={formData.arrivalDate}
        onChange={handleChange}
      />

      <label>Notes</label>
      <textarea
        name="notes"
        value={formData.notes}
        onChange={handleChange}
        placeholder="Additional information about the pet"
        rows="3"
      />

      <div className="form-actions">
        <button type="submit" disabled={loading}>
          {loading ? "Saving..." : pet ? "Update Pet" : "Add Pet"}
        </button>

        <button
          type="button"
          className="cancel-button"
          onClick={onCancel}
        >
          Cancel
        </button>
      </div>

    </form>
  );
}

export default PetForm;
