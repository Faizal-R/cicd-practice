import express from 'express';
import todoRoutes from './routes/todoRoutes';

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Routes
app.use('/todos', todoRoutes);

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
app.use((err: Error, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});