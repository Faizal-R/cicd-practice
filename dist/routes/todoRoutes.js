"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const TodoController_1 = require("../controllers/TodoController");
const router = (0, express_1.Router)();
const todoController = new TodoController_1.TodoController();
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
exports.default = router;
//# sourceMappingURL=todoRoutes.js.map