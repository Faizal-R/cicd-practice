export interface Todo {
    id: number;
    title: string;
    completed: boolean;
    createdAt: Date;
}
export declare class TodoModel {
    private todos;
    private nextId;
    getAll(): Todo[];
    getById(id: number): Todo | undefined;
    create(title: string): Todo;
    update(id: number, updates: Partial<Pick<Todo, 'title' | 'completed'>>): Todo | null;
    delete(id: number): boolean;
}
//# sourceMappingURL=Todo.d.ts.map