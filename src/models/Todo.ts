import { Schema, model } from 'mongoose';

export interface Todo {
  id: number;
  title: string;
  completed: boolean;
  createdAt: Date;
}


const todoSchema = new Schema<Todo>({
  id: { type: Number, required: true, unique: true },
  title: { type: String, required: true },
  completed: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
});

export const TodoModel = model<Todo>('Todo', todoSchema);