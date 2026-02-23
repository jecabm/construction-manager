import { ProjectStatus, Colors } from '../constants';

interface StatusColors {
  background: string;
  text: string;
}

/**
 * Returns the background and text colors for a project status badge.
 */
export const getStatusColors = (status: ProjectStatus): StatusColors => {
  switch (status) {
    case ProjectStatus.DRAFT:
      return { background: Colors.statusDraftBackground, text: Colors.statusDraft };
    case ProjectStatus.OPEN:
      return { background: Colors.statusOpenBackground, text: Colors.statusOpen };
    case ProjectStatus.IN_PROGRESS:
      return { background: Colors.statusInProgressBackground, text: Colors.statusInProgress };
    case ProjectStatus.COMPLETED:
      return { background: Colors.statusCompletedBackground, text: Colors.statusCompleted };
    default:
      return { background: Colors.statusDraftBackground, text: Colors.statusDraft };
  }
};
