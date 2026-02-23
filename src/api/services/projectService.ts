import { IProject, ICreateProjectRequest } from '../../interfaces';
import { ProjectStatus, RateType } from '../../constants';

/**
 * Mock data for development without a backend.
 */
const MOCK_PROJECTS: IProject[] = [
  {
    id: '1',
    title: 'Kitchen Remodel',
    location: 'Sydney, New South Wales',
    startDate: '2025-09-20',
    endDate: '2025-11-15',
    budget: 18500,
    status: ProjectStatus.IN_PROGRESS,
    trades: [
      { id: 't1', trade: 'Electrician', headcount: 2, minRate: 65, rateType: RateType.HOURLY },
      { id: 't2', trade: 'Carpenter', headcount: 3, minRate: 55, rateType: RateType.HOURLY },
    ],
    progress: 45,
    createdAt: '2025-09-15T10:00:00Z',
    updatedAt: '2025-10-20T14:30:00Z',
  },
  {
    id: '2',
    title: 'Garden',
    location: 'Brisbane, Queensland',
    startDate: '2025-10-12',
    endDate: '2025-11-05',
    budget: 5000,
    status: ProjectStatus.DRAFT,
    trades: [
      { id: 't3', trade: 'Plumber', headcount: 1, minRate: 50, rateType: RateType.HOURLY },
    ],
    progress: 0,
    createdAt: '2025-10-10T08:00:00Z',
    updatedAt: '2025-10-10T08:00:00Z',
  },
];

let mockStore = [...MOCK_PROJECTS];
let nextId = 3;

/**
 * Simulates a network delay.
 */
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Project service – abstraction layer between Redux sagas and the API.
 * Currently uses mock data; swap implementation to use apiClient for production.
 *
 * Follows Dependency Inversion Principle: sagas depend on this interface, not on
 * a concrete HTTP client.
 */
export const projectService = {
  /**
   * Fetch all projects.
   */
  async getAll(): Promise<IProject[]> {
    await delay(500);
    return [...mockStore];
  },

  /**
   * Fetch a single project by ID.
   */
  async getById(id: string): Promise<IProject | undefined> {
    await delay(300);
    return mockStore.find((p) => p.id === id);
  },

  /**
   * Create a new project.
   */
  async create(request: ICreateProjectRequest): Promise<IProject> {
    await delay(600);
    const now = new Date().toISOString();
    const newProject: IProject = {
      id: String(nextId++),
      title: request.title,
      location: request.location,
      startDate: request.startDate,
      endDate: request.endDate,
      budget: 0,
      status: ProjectStatus.DRAFT,
      trades: request.trades.map((t, idx) => ({
        id: `t-new-${idx}`,
        trade: t.trade,
        headcount: t.headcount,
        minRate: t.minRate,
        rateType: t.rateType,
      })),
      progress: 0,
      createdAt: now,
      updatedAt: now,
    };
    mockStore.unshift(newProject);
    return newProject;
  },

  /**
   * Update project status.
   */
  async updateStatus(id: string, status: ProjectStatus): Promise<void> {
    await delay(300);
    const project = mockStore.find((p) => p.id === id);
    if (project) {
      project.status = status;
      project.updatedAt = new Date().toISOString();
    }
  },

  /**
   * Delete a project.
   */
  async remove(id: string): Promise<void> {
    await delay(300);
    mockStore = mockStore.filter((p) => p.id !== id);
  },
};
