/**
 * Centralized API endpoint definitions.
 */
export const Endpoints = {
  projects: {
    list: '/projects',
    detail: (id: string) => `/projects/${id}`,
    create: '/projects',
    update: (id: string) => `/projects/${id}`,
    delete: (id: string) => `/projects/${id}`,
    updateStatus: (id: string) => `/projects/${id}/status`,
  },
  tasks: {
    list: '/tasks',
    byProject: (projectId: string) => `/projects/${projectId}/tasks`,
    detail: (id: string) => `/tasks/${id}`,
    create: '/tasks',
  },
  team: {
    list: '/team',
    detail: (id: string) => `/team/${id}`,
  },
} as const;
