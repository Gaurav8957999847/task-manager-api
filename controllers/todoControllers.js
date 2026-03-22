import mongoose from "mongoose";
import Todo from "../models/Todo.js";

/** Matches todos that are not completed (same logic as `completed=false` list filter). */
const ACTIVE_OR = [
  { completed: false },
  { completed: { $exists: false } },
  { completed: null },
];

// @route   POST /api/todos
export const createTodo = async (req, res, next) => {
  try {
    // get the data from the request body 
    const { title, description, dueDate, priority } = req.body;

    //this is the validation error
    if (!title) {
      res.status(400);
      throw new Error("Please add a title");
    }

    //  create the todo and link it to the logged-in user
    const todo = await Todo.create({
      user: req.user._id,
      title,
      description,
      dueDate,
      priority,
      completed: false,
    });

    res.status(201).json(todo);
  } catch (error) {
    next(error);
  }
};

export const getTodos = async (req, res, next) => {
  try {
    let query = { user: req.user._id };

    // --- FILTERS ---
    // "Active" = not done: must include docs where `completed` is false OR field is missing
    // (MongoDB `{ completed: false }` alone does NOT match missing `completed`)
    if (req.query.completed === "true") {
      query.completed = true;
    } else if (req.query.completed === "false") {
      query.$or = ACTIVE_OR;
    }
    if (req.query.dueDate) {
      query.dueDate = req.query.dueDate;
    }

    let result = Todo.find(query);

    // --- SORTING ---
    if (req.query.sort) {
      const sortBy = req.query.sort.split(",").join(" ");
      result = result.sort(sortBy);
    } else {
      result = result.sort("-createdAt");
    }

    // --- PAGINATION (so that the user will be able to see limited todo at a time which will not make the app slow)
    const page = parseInt(req.query.page) || 1; // Default to page 1
    const limit = parseInt(req.query.limit) || 10; // Default to 10 items per page
    const skip = (page - 1) * limit; // Calculate how many items to "skip"

    result = result.skip(skip).limit(limit);

    const baseUser = { user: req.user._id };

    const [summaryAll, summaryActive, summaryCompleted, total, todos] =
      await Promise.all([
        Todo.countDocuments(baseUser),
        Todo.countDocuments({ ...baseUser, $or: ACTIVE_OR }),
        Todo.countDocuments({ ...baseUser, completed: true }),
        Todo.countDocuments(query),
        result.exec(),
      ]);

    res.status(200).json({
      count: total,
      page,
      limit,
      todos,
      summary: {
        all: summaryAll,
        active: summaryActive,
        completed: summaryCompleted,
      },
    });
  } catch (error) {
    next(error);
  }
};


// @route   GET /api/todos/:id
export const getTodoById = async (req, res, next) => {
  try {

    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      res.status(400);
      throw new Error("Invalid ID format");
    }

    const todo = await Todo.findById(req.params.id);

    //checking if todo does exist or not
    if (!todo || todo.user.toString() !== req.user._id.toString()) {
      return res.status(404).json({ message: "Todo not found" }); // here the toString is used because in the mongodb the ids are stored in the form of the object
    }
    res.status(200).json(todo);
  } catch (error) {
    next(error);
  }
};

function parseCompleted(value) {
  if (value === undefined) return undefined;
  if (value === true || value === "true") return true;
  if (value === false || value === "false") return false;
  return Boolean(value);
}

// @route   PUT /api/todos/:id
export const updateTodo = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid todo id" });
    }

    const todo = await Todo.findById(req.params.id);

    if (!todo || todo.user.toString() !== req.user._id.toString()) {
      return res.status(404).json({ message: "Todo not found" });
    }

    const { title, description, dueDate, priority, completed } = req.body;
    const updates = {};
    if (title !== undefined) updates.title = title;
    if (description !== undefined) updates.description = description;
    if (dueDate !== undefined) updates.dueDate = dueDate;
    if (priority !== undefined) updates.priority = priority;
    if (completed !== undefined) updates.completed = parseCompleted(completed);

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ message: "No fields to update" });
    }

    const updated = await Todo.findByIdAndUpdate(
      req.params.id,
      { $set: updates },
      { new: true, runValidators: true },
    );

    if (!updated) {
      return res.status(404).json({ message: "Todo not found" });
    }

    res.status(200).json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route   DELETE /api/todos/:id
export const deleteTodo = async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);

    if (!todo || todo.user.toString() !== req.user._id.toString()) {
      return res
        .status(404)
        .json({ message: "Todo not found or unauthorized" });
    }

    await todo.deleteOne();
    res.status(200).json({ message: "Todo removed" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};