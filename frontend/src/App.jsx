
import { useEffect, useState, useRef } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import PetStats from "./components/PetStats";
import FilterBar from "./components/FilterBar";
import PetCard from "./components/PetCard";
import PetForm from "./components/PetForm";
import Footer from "./components/Footer";

import {
  getPets,
  getStats,
  addPet,
  updatePet,
  deletePet,
} from "./services/api";

import "./App.css";

function App() {
  const [pets, setPets] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    available: 0,
    adopted: 0,
  });

  const [selectedSpecies, setSelectedSpecies] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingPet, setEditingPet] = useState(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const formRef = useRef(null);

  // Load pets and statistics
  const loadData = async (species = selectedSpecies) => {
    try {
      setLoading(true);
      setError("");

      const [petsData, statsData] = await Promise.all([
        getPets(species),
        getStats(),
      ]);

      setPets(petsData);
      setStats(statsData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData("All");
  }, []);

  // Scroll to form when it opens
  useEffect(() => {
    if (showForm && formRef.current) {
      formRef.current.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  }, [showForm, editingPet]);

  // Filter pets
  const handleFilter = (species) => {
    setSelectedSpecies(species);
    loadData(species);
  };

  // Add or update pet
  const handleFormSubmit = async (petData) => {
    try {
      setSaving(true);
      setError("");

      if (editingPet) {
        await updatePet(editingPet.id, petData);
      } else {
        await addPet(petData);
      }

      setShowForm(false);
      setEditingPet(null);

      await loadData();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  // Open edit form
  const handleEdit = (pet) => {
    setError("");
    setEditingPet(pet);
    setShowForm(true);
  };

  // Delete pet
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this pet?"
    );

    if (!confirmed) return;

    try {
      setError("");
      await deletePet(id);
      await loadData();
    } catch (err) {
      setError(err.message);
    }
  };

  // Adopt pet
  const handleAdopt = async (id) => {
    try {
      setError("");
      await updatePet(id, { status: "Adopted" });
      await loadData();
    } catch (err) {
      setError(err.message);
    }
  };

  // Open add form
  const handleAddNew = () => {
    setError("");
    setEditingPet(null);
    setShowForm(true);
  };

  // Close form
  const handleCancel = () => {
    setShowForm(false);
    setEditingPet(null);
    setError("");
  };

  return (
    <>
      <Navbar />

      <main>
        <Hero />

        <PetStats stats={stats} />

        <section id="pets" className="pets-section">

          <div className="pets-heading">
            <div>
              <p className="section-tag">MEET YOUR NEW FRIEND</p>
              <h2>Find Your Perfect Companion</h2>
              <p>
                Every pet has a story. Maybe you are part of its next chapter.
              </p>
            </div>

            <button
              type="button"
              className="add-pet-button"
              onClick={handleAddNew}
            >
              + Add New Pet
            </button>
          </div>

          <FilterBar
            selectedSpecies={selectedSpecies}
            onFilterChange={handleFilter}
          />

          {showForm && (
            <div ref={formRef}>
              <PetForm
                key={editingPet ? editingPet.id : "new-pet"}
                pet={editingPet}
                onSubmit={handleFormSubmit}
                onCancel={handleCancel}
                loading={saving}
              />
            </div>
          )}

          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          {loading ? (
            <div className="loading-message">
              Loading pets...
            </div>
          ) : pets.length === 0 ? (
            <div className="empty-message">
              <span>🐾</span>
              <h3>No pets found</h3>
              <p>There are no pets in this category right now.</p>
            </div>
          ) : (
            <div className="pets-grid">
              {pets.map((pet) => (
                <PetCard
                  key={pet.id}
                  pet={pet}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  onAdopt={handleAdopt}
                />
              ))}
            </div>
          )}

        </section>
      </main>

      <Footer />
    </>
  );
}

export default App;
