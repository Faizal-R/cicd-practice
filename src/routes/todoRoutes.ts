import { Router } from 'express';
import { TodoController } from '../controllers/TodoController';

const router: Router = Router();
const todoController = new TodoController();

// GET /todos - Get all todos
router.get('/', todoController.getAllTodos.bind(todoController));

// GET /todos/:id - Get a specific todo
router.get('/:id', todoController.getTodoById.bind(todoController));

// POST /todos - Create a new todo
router.post('/', todoController.createTodo.bind(todoController));

// PUT /todos/:id - Update a todo
router.put('/:id', todoController.updateTodo.bind(todoController));

// DELETE /todos/:id - Delete a todo
router.delete('/:id', todoController.deleteTodo.bind(todoController));

export default router;