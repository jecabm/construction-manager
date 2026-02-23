/**
 * Form validation utilities.
 */

export const isNotEmpty = (value: string): boolean => value.trim().length > 0;

export const isValidDate = (dateStr: string): boolean => {
  // Accepts DD/MM/YYYY
  const regex = /^\d{2}\/\d{2}\/\d{4}$/;
  if (!regex.test(dateStr)) return false;
  const [dd, mm, yyyy] = dateStr.split('/').map(Number);
  const date = new Date(yyyy, mm - 1, dd);
  return date.getDate() === dd && date.getMonth() === mm - 1 && date.getFullYear() === yyyy;
};

export const isPositiveNumber = (value: number): boolean => value > 0;
