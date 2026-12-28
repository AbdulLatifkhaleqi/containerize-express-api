import { Schema, model, InferSchemaType } from "mongoose";

const taskSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
      maxlength: 100,
    },

    description: {
      type: String,
      trim: true,
      maxlength: 500,
    },

    completed: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

taskSchema.index({
  completed: 1,
  createdAt: -1,
  _id: -1,
});

export type ITask = InferSchemaType<typeof taskSchema>;

export const TaskModel = model<ITask>("Task", taskSchema);
