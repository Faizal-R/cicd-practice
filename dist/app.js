"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const todoRoutes_1 = __importDefault(require("./routes/todoRoutes"));
const app = (0, express_1.default)();
const port = process.env.PORT || 3000;
// Middleware
app.use(express_1.default.json());
// Routes
app.use('/todos', todoRoutes_1.default);
// Root route
app.get('/', (req, res) => {
    res.json({
        message: 'Welcome to the Todo API',
        endpoints: {
            'GET /todos': 'Get all todos',
            'GET /todos/:id': 'Get a specific todo',
            'POST /todos': 'Create a new todo (body: { title: string })',
            'PUT /todos/:id': 'Update a todo (body: { title?: string, completed?: boolean })',
            'DELETE /todos/:id': 'Delete a todo'
        }
    });
});
// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Something went wrong!' });
});
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
//# sourceMappingURL=app.js.map