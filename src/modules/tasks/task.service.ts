import { TaskModel } from "./task.model.js";
import type { ListTasksQuery } from "./task.validation.js";

export const getTasksService = async (query: ListTasksQuery) => {
  const { page, limit, completed, sort } = query;

  const skip = (page - 1) * limit;

  // Build database filter
  const filter: { completed?: boolean } = {};

  if (completed !== undefined) {
    filter.completed = completed === "true";
  }

  // Determine sorting direction
  const sortOrder = sort === "asc" ? 1 : -1;

  // Execute database queries
  const [tasks, totalTasks] = await Promise.all([
    TaskModel.find(filter)
      .sort({
        createdAt: sortOrder,
        _id: sortOrder,
      })
      .skip(skip)
      .limit(limit),

    TaskModel.countDocuments(filter),
  ]);

  const totalPages = Math.ceil(totalTasks / limit);

  return {
    results: tasks.length,

    pagination: {
      currentPage: page,
      limit,
      totalTasks,
      totalPages,
      hasNextPage: page < totalPages,
      hasPreviousPage: page > 1,
    },

    data: tasks,
  };
};
