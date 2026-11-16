import express from 'express';
import {
  createNote,
  getAllNotes,
  getNoteById,
  editNoteById,
  deleteNoteById
} from '../controller/note-controller.js';
import validate from '../../../middlewares/validate.js';
import { validateQuery } from '../../../middlewares/validate.js';
import {
  NotePayloadSchema,
  noteQuerySchema
} from '../validator/schema.js';

const router = express.Router();

router.post('/notes', validate(NotePayloadSchema), createNote);
router.get('/notes', validateQuery(noteQuerySchema), getAllNotes);
router.get('/notes/:id', getNoteById);
router.put('/notes/:id', validate(NotePayloadSchema), editNoteById);
router.delete('/notes/:id', deleteNoteById);

export default router;