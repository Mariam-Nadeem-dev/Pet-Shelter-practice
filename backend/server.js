
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { createClient } = require("@supabase/supabase-js");

const app = express();

app.use(cors());
app.use(express.json());

const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_SECRET_KEY
);

const PORT = process.env.PORT || 5000;

const speciesList = ["Cat", "Dog", "Rabbit", "Bird"];
const statusList = ["Available", "Adopted"];

function validatePet(body, isUpdate = false) {
    const { name, species, age, arrivalDate, status } = body;

    if (!isUpdate || name !== undefined) {
        if (typeof name !== "string" || !name.trim()) {
            return "Name is required";
        }
    }

    if (!isUpdate || species !== undefined) {
        if (!speciesList.includes(species)) {
            return "Invalid species";
        }
    }

    if (age !== undefined && age !== null) {
        if (!Number.isInteger(age) || age < 0 || age > 30) {
            return "Age must be a whole number between 0 and 30";
        }
    }

    if (arrivalDate !== undefined && arrivalDate !== null && arrivalDate !== "") {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(arrivalDate)) {
            return "Arrival date must be YYYY-MM-DD";
        }

        const date = new Date(arrivalDate + "T00:00:00Z");

        if (isNaN(date.getTime()) ||
            date.toISOString().slice(0, 10) !== arrivalDate) {
            return "Invalid arrival date";
        }

        const today = new Date().toISOString().slice(0, 10);

        if (arrivalDate > today) {
            return "Arrival date cannot be in the future";
        }
    }

    if (status !== undefined && !statusList.includes(status)) {
        return "Invalid status";
    }

    return null;
}

function convertPet(body) {
    const pet = {};

    if (body.name !== undefined) pet.name = body.name.trim();
    if (body.species !== undefined) pet.species = body.species;
    if (body.age !== undefined) pet.age = body.age;
    if (body.arrivalDate !== undefined) {
        pet.arrival_date = body.arrivalDate || null;
    }
    if (body.status !== undefined) pet.status = body.status;
    if (body.notes !== undefined) pet.notes = body.notes;

    return pet;
}

app.get("/", (req, res) => {
    res.send("Pet Shelter API is running");
});

// GET all pets with optional filters
app.get("/api/pets", async (req, res) => {
    try {
        let query = supabase.from("pets").select("*");

        if (req.query.species) {
            query = query.eq("species", req.query.species);
        }

        if (req.query.status) {
            query = query.eq("status", req.query.status);
        }

        const { data, error } = await query.order("id");

        if (error) throw error;

        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET pet statistics
app.get("/api/pets/stats", async (req, res) => {
    try {
        const { data, error } = await supabase
            .from("pets")
            .select("id, status, species");

        if (error) throw error;

        const stats = {
            total: data.length,
            available: data.filter(p => p.status === "Available").length,
            adopted: data.filter(p => p.status === "Adopted").length
        };

        res.status(200).json(stats);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET one pet by ID
app.get("/api/pets/:id", async (req, res) => {
    try {
        if (!/^\d+$/.test(req.params.id)) {
            return res.status(404).json({ error: "Pet not found" });
        }

        const { data, error } = await supabase
            .from("pets")
            .select("*")
            .eq("id", req.params.id)
            .maybeSingle();

        if (error) throw error;

        if (!data) {
            return res.status(404).json({ error: "Pet not found" });
        }

        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// POST add new pet
app.post("/api/pets", async (req, res) => {
    try {
        const validationError = validatePet(req.body);

        if (validationError) {
            return res.status(400).json({ error: validationError });
        }

        const { data, error } = await supabase
            .from("pets")
            .insert(convertPet(req.body))
            .select()
            .single();

        if (error) throw error;

        res.status(201).json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// PATCH update pet
app.patch("/api/pets/:id", async (req, res) => {
    try {
        if (!/^\d+$/.test(req.params.id)) {
            return res.status(404).json({ error: "Pet not found" });
        }

        const allowedFields = [
            "name", "species", "age", "arrivalDate", "status", "notes"
        ];

        const hasFields = allowedFields.some(
            field => Object.prototype.hasOwnProperty.call(req.body, field)
        );

        if (!hasFields) {
            return res.status(400).json({ error: "Nothing to update" });
        }

        const validationError = validatePet(req.body, true);

        if (validationError) {
            return res.status(400).json({ error: validationError });
        }

        const { data, error } = await supabase
            .from("pets")
            .update(convertPet(req.body))
            .eq("id", req.params.id)
            .select()
            .maybeSingle();

        if (error) throw error;

        if (!data) {
            return res.status(404).json({ error: "Pet not found" });
        }

        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// DELETE pet
app.delete("/api/pets/:id", async (req, res) => {
    try {
        if (!/^\d+$/.test(req.params.id)) {
            return res.status(404).json({ error: "Pet not found" });
        }

        const { data, error } = await supabase
            .from("pets")
            .delete()
            .eq("id", req.params.id)
            .select()
            .maybeSingle();

        if (error) throw error;

        if (!data) {
            return res.status(404).json({ error: "Pet not found" });
        }

        res.status(200).json({
            message: "Pet deleted successfully",
            pet: data
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Pet Shelter API running on port ${PORT}`);
    });
}

module.exports = app;