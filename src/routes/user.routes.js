import { Router } from 'express';
import { register, login, getUser, updateUser, deleteUser } from '../controllers/user.controller.js';
import { auth } from '../middlewares/auth.js';

const r = Router();

r.post('/register', register);
r.post('/login', login);
r.get('/me', auth, getUser);
r.put('/:id', auth, updateUser);
r.delete('/:id', auth, deleteUser);

export default r;
