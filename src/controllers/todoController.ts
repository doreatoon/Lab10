import { Request, Response } from "express";
import fs from "fs";
import path from "path";
import { TodoItem } from "../data/seed";

const dataPath = path.join(__dirname, "../data/todos.json");

const getTodos = (): TodoItem[] => {
  try {
    const data = fs.readFileSync(dataPath, "utf-8");
    return JSON.parse(data);
  } catch { return []; }
};

const saveTodos = (todos: TodoItem[]) => {
  fs.writeFileSync(dataPath, JSON.stringify(todos, null, 2));
};

export const todoController = {
  list: (req: Request, res: Response) => {
    res.render("list", {
      listTitle: "Today (MVC + JSON)",
      items: getTodos(),
      username: req.session.username
    });
  },

  add: (req: Request, res: Response) => {
    const name = (req.body.newItem ?? "").toString().trim();
    if (name) {
      const todos = getTodos();
      const maxId = todos.reduce((m, it) => Math.max(m, it.id), 0);
      todos.push({ id: maxId + 1, name });
      saveTodos(todos);
    }
    res.redirect("/todos");
  },

  delete: (req: Request, res: Response) => {
    const id = Number(req.body.checkbox);
    if (!Number.isNaN(id)) {
      const todos = getTodos().filter((t) => t.id !== id);
      saveTodos(todos);
    }
    res.redirect("/todos");
  }
};