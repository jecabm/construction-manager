/**
 * Date and currency formatting utilities.
 * Follows Single Responsibility Principle – only formatting logic here.
 */

/**
 * Formats an ISO date string to "Mon DD" (e.g. "Sep 20").
 */
export const formatShortDate = (isoDate: string): string => {
  if (!isoDate) return '';
  const date = new Date(isoDate);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${months[date.getMonth()]} ${date.getDate().toString().padStart(2, '0')}`;
};

/**
 * Formats a date range as "Sep 20 - Nov 15".
 */
export const formatDateRange = (startIso: string, endIso: string): string => {
  return `${formatShortDate(startIso)} - ${formatShortDate(endIso)}`;
};

/**
 * Formats a number as USD currency: "$18,500".
 */
export const formatCurrency = (amount: number): string => {
  return `$${amount.toLocaleString('en-US')}`;
};

/**
 * Formats an ISO date string to DD/MM/YYYY.
 */
export const formatDateDMY = (isoDate: string): string => {
  if (!isoDate) return '';
  const date = new Date(isoDate);
  const dd = String(date.getDate()).padStart(2, '0');
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const yyyy = date.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
};
