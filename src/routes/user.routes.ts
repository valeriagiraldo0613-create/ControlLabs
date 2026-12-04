
import { Router } from 'express';
import { UserController } from '../controllers/user.controller';
import { authenticate, authorize } from '../middlewares/auth.middleware';

const router = Router();

// Registro público de usuarios.
// El servicio solamente permite los roles GUARDA e INSTRUCTOR.
router.post('/', UserController.createUser);

// Las demás rutas requieren autenticación y rol ADMIN.
router.use(authenticate);
router.use(authorize('ADMIN'));

router.get('/', UserController.getUsers);
router.get('/:id', UserController.getUserById);
router.patch('/:id', UserController.updateUser);
router.delete('/:id', UserController.deleteUser);

export default router;
