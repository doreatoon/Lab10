import express from "express";
import session from "express-session";
import path from "path";
import { requireLogin } from "./middleware/requireLogin";
import { authController } from "./controllers/authController";
import { todoController } from "./controllers/todoController";

const app = express();

app.use(express.urlencoded({ extended: true })); 
app.use(express.static(path.join(process.cwd(), "public")));
app.set("view engine", "ejs"); 

app.use(session({
  secret: "replace-with-a-strong-secret", 
  resave: false, 
  saveUninitialized: false, 
  cookie: { httpOnly: true, sameSite: "lax", maxAge: 3600000 }
}));

// Routes
app.get("/", authController.renderLogin);
app.post("/login", authController.login);
app.get("/todos", requireLogin, todoController.list);
app.post("/add", requireLogin, todoController.add); 
app.post("/delete", requireLogin, todoController.delete); 
app.post("/logout", requireLogin, authController.logout); 

app.listen(3000, () => console.log("Server: http://localhost:3000"));