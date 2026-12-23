
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api/pets";

// Get all pets
export const getPets = async (species = "All") => {
  let url = API_URL;

  if (species !== "All") {
    url += `?species=${encodeURIComponent(species)}`;
  }

  const response = await fetch(url);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Unable to load pets");
  }

  return data;
};

// Get statistics
export const getStats = async () => {
  const response = await fetch(`${API_URL}/stats`);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Unable to load statistics");
  }

  return data;
};

// Add pet
export const addPet = async (petData) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(petData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Unable to add pet");
  }

  return data;
};

// Update pet
export const updatePet = async (id, petData) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(petData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Unable to update pet");
  }

  return data;
};

// Delete pet
export const deletePet = async (id) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Unable to delete pet");
  }

  return data;
};
