import express from "express";
import {
  createTodo,
  getTodos,
  getTodoById,
  updateTodo,
  deleteTodo,
} from "../controllers/todoControllers.js";
import { protect } from "../middleware/authmiddleware.js"; 

const router = express.Router();

// Apply protect to all routes below this line 
router.use(protect);

// Routes for /api/todos 
router
  .route("/")
  .post(createTodo) // Create a todo
  .get(getTodos); // Get all user todos

// Routes for /api/todos/:id 
router
  .route("/:id")
  .get(getTodoById) // Get one todo 
  .put(updateTodo) // Update a todo 
  .delete(deleteTodo); // Delete a todo

export default router;
