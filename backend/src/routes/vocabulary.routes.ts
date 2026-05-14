import { Router } from "express";
import {
  getAllVocabularies,
  createVocabulary,
  getVocabularyById,
  updateVocabulary,
  deleteVocabulary,
} from "../controllers/vocabulary.controller";

const router = Router();

// GET
router.get("/", getAllVocabularies);

// POST
router.post("/", createVocabulary);

// GET by ID
router.get("/:id", getVocabularyById);

// PUT by ID
router.put("/:id", updateVocabulary);

// DELETE by ID
router.delete("/:id", deleteVocabulary);

export default router;
