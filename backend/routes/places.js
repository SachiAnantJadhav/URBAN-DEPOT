const express = require("express");
const router = express.Router();
const admin = require("firebase-admin");

// Firestore reference
const db = admin.firestore();

// GET all places
router.get("/", async (req, res) => {
  try {
    const snapshot = await db.collection("places").get();
    const places = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.status(200).json(places);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch places" });
  }
});

// PUT: verify a place
router.put("/verify/:id", async (req, res) => {
  try {
    await db.collection("places").doc(req.params.id).update({ verified: true });
    res.status(200).json({ message: "Place verified" });
  } catch (error) {
    res.status(500).json({ error: "Failed to verify place" });
  }
});

// DELETE a place
router.delete("/:id", async (req, res) => {
  try {
    await db.collection("places").doc(req.params.id).delete();
    res.status(200).json({ message: "Place deleted" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete place" });
  }
});

module.exports = router;
