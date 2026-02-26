import { Request, Response } from "express";
import { seedUsers } from "../data/seed";

export const authController = {
  renderLogin: (req: Request, res: Response) => {
    const q = req.query.q;
    const error = q === "invalid" ? "Invalid credentials" : q === "need-login" ? "Please login first" : null;
    res.render("index", { error });
  },

  login: (req: Request, res: Response) => {
    const username = (req.body.username ?? "").toString().trim();
    const password = (req.body.password ?? "").toString();

    const user = seedUsers.find((u) => u.username === username && u.password === password);

    if (!user) return res.redirect("/?q=invalid");

    req.session.userId = user.id;
    req.session.username = user.username;
    res.redirect("/todos");
  },

  logout: (req: Request, res: Response) => {
    req.session.destroy(() => res.redirect("/"));
  }
};