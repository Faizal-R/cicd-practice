import { Request, Response } from "express";
import { TodoModel, Todo } from "../models/Todo";

export class TodoController {
  getAllTodos(req: Request, res: Response): void {
    const todos = TodoModel.find();
    res.json(todos);
  }

  getTodoById(req: Request, res: Response): void {
    const id = parseInt(req.params.id as string);
    const todo = TodoModel.findById(id);
    if (!todo) {
      res.status(404).json({ error: "Todo not found" });
      return;
    }

    res.json(todo);
  }

  createTodo(req: Request, res: Response): void {
    const { title } = req.body;

    if (!title || typeof title !== "string") {
      res.status(400).json({ error: "Title is required and must be a string" });
      return;
    }

    const todo = TodoModel.create({
      title,
      completed: false,
      createdAt: new Date(),
    });
    res.status(201).json(todo);
  }

  updateTodo(req: Request, res: Response): void {
    const id = parseInt(req.params.id as string);
    const { title, completed } = req.body;

    const updates: Partial<Todo> = {};
    if (title !== undefined) {
      if (typeof title !== "string") {
        res.status(400).json({ error: "Title must be a string" });
        return;
      }
      updates.title = title;
    }
    if (completed !== undefined) {
      if (typeof completed !== "boolean") {
        res.status(400).json({ error: "Completed must be a boolean" });
        return;
      }
      updates.completed = completed;
    }

    const todo = TodoModel.findByIdAndUpdate(id, updates, { new: true });

    if (!todo) {
      res.status(404).json({ error: "Todo not found" });
      return;
    }

    res.json(todo);
  }

  deleteTodo(req: Request, res: Response): void {
    const id = parseInt(req.params.id as string);
    const deleted = TodoModel.findOneAndDelete({ _id: id });

    if (!deleted) {
      res.status(404).json({ error: "Todo not found" });
      return;
    }

    res.status(204).send();
  }
}
