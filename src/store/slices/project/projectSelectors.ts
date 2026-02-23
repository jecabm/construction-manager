import { createSelector } from '@reduxjs/toolkit';
import { RootState } from '../../index';
import { ProjectStatus } from '../../../constants';
import { IProject } from '../../../interfaces';

/**
 * Select all projects.
 */
export const selectAllProjects = (state: RootState): IProject[] =>
  state.project.projects;

/**
 * Select the active filter.
 */
export const selectActiveFilter = (state: RootState): ProjectStatus | 'ALL' =>
  state.project.activeFilter;

/**
 * Select filtered projects based on active filter (memoized).
 */
export const selectFilteredProjects = createSelector(
  [(state: RootState) => state.project.projects, (state: RootState) => state.project.activeFilter],
  (projects, activeFilter): IProject[] => {
    if (activeFilter === 'ALL') return projects;
    return projects.filter((p) => p.status === activeFilter);
  }
);

/**
 * Select a project by ID.
 */
export const selectProjectById = (id: string) => (state: RootState): IProject | undefined =>
  state.project.projects.find((p) => p.id === id);

/**
 * Select loading state.
 */
export const selectProjectLoading = (state: RootState): boolean =>
  state.project.isLoading;

/**
 * Select error state.
 */
export const selectProjectError = (state: RootState): string | null =>
  state.project.error;

/**
 * Select monthly velocity info (memoized to avoid unnecessary re-renders).
 */
export const selectMonthlyVelocity = createSelector(
  [(state: RootState) => state.project.projects, (state: RootState) => state.project.monthlyTarget],
  (projects, monthlyTarget) => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    const count = projects.filter((p) => {
      const created = new Date(p.createdAt);
      return created.getMonth() === currentMonth && created.getFullYear() === currentYear;
    }).length;

    return {
      current: count,
      target: monthlyTarget,
    };
  }
);
