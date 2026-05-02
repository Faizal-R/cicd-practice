"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TodoModel = void 0;
class TodoModel {
    constructor() {
        this.todos = [];
        this.nextId = 1;
    }
    getAll() {
        return this.todos;
    }
    getById(id) {
        return this.todos.find(todo => todo.id === id);
    }
    create(title) {
        const todo = {
            id: this.nextId++,
            title,
            completed: false,
            createdAt: new Date()
        };
        this.todos.push(todo);
        return todo;
    }
    update(id, updates) {
        const todo = this.getById(id);
        if (!todo)
            return null;
        if (updates.title !== undefined)
            todo.title = updates.title;
        if (updates.completed !== undefined)
            todo.completed = updates.completed;
        return todo;
    }
    delete(id) {
        const index = this.todos.findIndex(todo => todo.id === id);
        if (index === -1)
            return false;
        this.todos.splice(index, 1);
        return true;
    }
}
exports.TodoModel = TodoModel;
//# sourceMappingURL=Todo.js.map