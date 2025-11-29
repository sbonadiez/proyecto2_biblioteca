import { Router } from 'express';
import { auth } from '../middlewares/auth.js';
import { createBook, getBook, getBooks, updateBook, deleteBook } from '../controllers/book.controller.js';

const r = Router();

r.post('/', auth, createBook);
r.get('/', getBooks);
r.get('/:id', getBook);
r.put('/:id', auth, updateBook);
r.delete('/:id', auth, deleteBook);

export default r;
