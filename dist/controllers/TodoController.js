"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TodoController = void 0;
const Todo_1 = require("../models/Todo");
const todoModel = new Todo_1.TodoModel();
class TodoController {
    getAllTodos(req, res) {
        const todos = todoModel.getAll();
        res.json(todos);
    }
    getTodoById(req, res) {
        const id = parseInt(req.params.id);
        const todo = todoModel.getById(id);
        if (!todo) {
            res.status(404).json({ error: 'Todo not found' });
            return;
        }
        res.json(todo);
    }
    createTodo(req, res) {
        const { title } = req.body;
        if (!title || typeof title !== 'string') {
            res.status(400).json({ error: 'Title is required and must be a string' });
            return;
        }
        const todo = todoModel.create(title);
        res.status(201).json(todo);
    }
    updateTodo(req, res) {
        const id = parseInt(req.params.id);
        const { title, completed } = req.body;
        const updates = {};
        if (title !== undefined)
            updates.title = title;
        if (completed !== undefined)
            updates.completed = completed;
        const todo = todoModel.update(id, updates);
        if (!todo) {
            res.status(404).json({ error: 'Todo not found' });
            return;
        }
        res.json(todo);
    }
    deleteTodo(req, res) {
        const id = parseInt(req.params.id);
        const deleted = todoModel.delete(id);
        if (!deleted) {
            res.status(404).json({ error: 'Todo not found' });
            return;
        }
        res.status(204).send();
    }
}
exports.TodoController = TodoController;
//# sourceMappingURL=TodoController.js.map