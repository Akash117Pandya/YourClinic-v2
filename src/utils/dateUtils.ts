/**
 * Centralized date/time validation for appointment booking.
 * All appointment creation, rescheduling, and follow-up flows must use these utilities.
 */

/** Get today's date as YYYY-MM-DD in local time (no timezone issues) */
export function getTodayString(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

/** Get the current local date object with time zeroed out */
export function getTodayDate(): Date {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

/** Convert a YYYY-MM-DD string to a local Date with time zeroed */
export function parseDateStr(dateStr: string): Date {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, m - 1, d);
}

/** Check if a date string is before today (past date) */
export function isPastDate(dateStr: string): boolean {
  const date = parseDateStr(dateStr);
  const today = getTodayDate();
  return date < today;
}

/** Check if a date string is today */
export function isToday(dateStr: string): boolean {
  return dateStr === getTodayString();
}

/** Convert time string like "10:30 AM" to minutes since midnight */
export function timeToMinutes(timeStr: string): number {
  const match = timeStr.match(/(\d+):(\d+)\s*(AM|PM)/i);
  if (!match) return -1;
  let hours = parseInt(match[1], 10);
  const minutes = parseInt(match[2], 10);
  const period = match[3].toUpperCase();
  if (period === 'PM' && hours !== 12) hours += 12;
  if (period === 'AM' && hours === 12) hours = 0;
  return hours * 60 + minutes;
}

/** Check if a time slot is in the past (for today's appointments) */
export function isPastTime(timeStr: string): boolean {
  const now = new Date();
  const nowMinutes = now.getHours() * 60 + now.getMinutes();
  const slotMinutes = timeToMinutes(timeStr);
  // A slot is "past" if it's less than 30 minutes from now (can't book a slot starting in < 30 min)
  return slotMinutes <= nowMinutes + 30;
}

/**
 * Validate whether a date+time combination is bookable.
 * Returns { valid: boolean, error?: string }
 */
export function validateAppointmentSlot(
  dateStr: string,
  timeStr: string
): { valid: boolean; error?: string } {
  // 1. Date must not be in the past
  if (isPastDate(dateStr)) {
    return { valid: false, error: 'Appointments cannot be booked for a past date.' };
  }

  // 2. If date is today, time must be in the future
  if (isToday(dateStr) && isPastTime(timeStr)) {
    return { valid: false, error: 'This time slot has already passed. Please select a future time.' };
  }

  // 3. Date must be a valid string
  if (!dateStr || !timeStr) {
    return { valid: false, error: 'Please select both a date and time.' };
  }

  return { valid: true };
}

/**
 * Filter available time slots, removing past ones for today.
 * Returns only future-available slots.
 */
export function filterAvailableSlots(
  slots: string[],
  dateStr: string,
  unavailableSlots: string[] = []
): string[] {
  return slots.filter(slot => {
    if (unavailableSlots.includes(slot)) return false;
    if (isToday(dateStr) && isPastTime(slot)) return false;
    return true;
  });
}

/** Check if a reschedule target date+time is valid */
export function validateReschedule(
  dateStr: string,
  timeStr: string
): { valid: boolean; error?: string } {
  return validateAppointmentSlot(dateStr, timeStr);
}

/** Check if a follow-up date+time is valid */
export function validateFollowUp(
  dateStr: string,
  timeStr: string
): { valid: boolean; error?: string } {
  return validateAppointmentSlot(dateStr, timeStr);
}
