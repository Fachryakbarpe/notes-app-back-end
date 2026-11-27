import express from 'express';
import {
  createNote,
  getAllNotes,
  getNoteById,
  editNoteById,
  deleteNoteById
} from '../controller/note-controller.js';
import authenticateToken from '../../../middlewares/auth.js';
import { validateQuery } from '../../../middlewares/validate.js';
import validate from '../../../middlewares/validate.js';
import {
  NotePayloadSchema,
  noteQuerySchema
} from '../validator/schema.js';

const router = express.Router();

router.post('/notes', authenticateToken, validate(NotePayloadSchema), createNote);
router.get('/notes', authenticateToken, validateQuery(noteQuerySchema), getAllNotes);
router.get('/notes/:id', authenticateToken, getNoteById);
router.put('/notes/:id', authenticateToken, validate(NotePayloadSchema), editNoteById);
router.delete('/notes/:id', authenticateToken, deleteNoteById);

export default router;