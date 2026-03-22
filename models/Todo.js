import mongoose from "mongoose";

const todoSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    title: {
      type: String,
      required: [true, "Title is required"], 
    },
    description: {
      type: String, 
    },
    completed: {
      type: Boolean,
      default: false,
    },
    dueDate: {
      type: Date, 
    },
    priority: {
      type: String,
      enum: ["low", "medium", "high"], 
      default: "medium",
    },
  },
  {
    timestamps: true, 
  },
);

const Todo = mongoose.model("Todo", todoSchema);

export default Todo;
