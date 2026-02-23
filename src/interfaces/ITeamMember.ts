/**
 * Represents a team member / worker.
 */
export interface ITeamMember {
  id: string;
  name: string;
  role: string;
  avatarUrl?: string;
  phone?: string;
  email?: string;
}
