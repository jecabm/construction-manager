/**
 * Represents a task linked to a project.
 */
export interface ITask {
  id: string;
  projectId: string;
  title: string;
  description?: string;
  completed: boolean;
  dueDate?: string;
  assignedTo?: string;
  createdAt: string;
}
