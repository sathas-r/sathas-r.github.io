export interface DateInterval {
  /** Format: "YYYY-MM" */
  startDate: string;
  /** Format: "YYYY-MM". Omit for ongoing ("Present") roles. */
  endDate?: string;
  /** When true, excluded from full-time total experience and counted separately. */
  isInternship?: boolean;
}

const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

function parseYearMonthIndex(value: string): number {
  const [yearStr, monthStr] = value.split('-');
  const year = Number(yearStr);
  const month = Number(monthStr);
  return year * 12 + (month - 1);
}

function getCurrentMonthIndex(referenceDate: Date = new Date()): number {
  return referenceDate.getFullYear() * 12 + referenceDate.getMonth();
}

/**
 * Inclusive calendar month duration (LinkedIn-style: e.g. Mar–Jun = 4 mos).
 */
export function calculateRoleMonths(
  role: DateInterval,
  referenceDate: Date = new Date()
): number {
  const startIdx = parseYearMonthIndex(role.startDate);
  const endIdx = role.endDate
    ? parseYearMonthIndex(role.endDate)
    : getCurrentMonthIndex(referenceDate);

  if (endIdx < startIdx) return 0;
  return endIdx - startIdx + 1;
}

/**
 * Merges overlapping intervals before summing so total experience is never double-counted.
 */
export function calculateTotalMonths(
  roles: DateInterval[],
  referenceDate: Date = new Date()
): number {
  if (roles.length === 0) return 0;
  const nowIdx = getCurrentMonthIndex(referenceDate);

  const ranges = roles
    .map((role) => {
      const start = parseYearMonthIndex(role.startDate);
      const end = role.endDate ? parseYearMonthIndex(role.endDate) : nowIdx;
      return [start, end] as [number, number];
    })
    .filter(([start, end]) => end >= start)
    .sort((a, b) => a[0] - b[0]);

  if (ranges.length === 0) return 0;

  const merged: [number, number][] = [ranges[0]];
  for (let i = 1; i < ranges.length; i += 1) {
    const [start, end] = ranges[i];
    const last = merged[merged.length - 1];
    if (start <= last[1] + 1) {
      last[1] = Math.max(last[1], end);
    } else {
      merged.push([start, end]);
    }
  }

  return merged.reduce((sum, [start, end]) => sum + (end - start + 1), 0);
}

/**
 * Formats total months as e.g. "4 mos", "1 yr", "1 yr 5 mos", "2 yrs 10 mos".
 */
export function formatDuration(totalMonths: number): string {
  if (totalMonths <= 0) return '< 1 mo';
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  const yearPart = years > 0 ? `${years} ${years === 1 ? 'yr' : 'yrs'}` : '';
  const monthPart = months > 0 ? `${months} ${months === 1 ? 'mo' : 'mos'}` : '';

  if (yearPart && monthPart) return `${yearPart} ${monthPart}`;
  return yearPart || monthPart;
}

/**
 * Compact badge label for narrow pills (e.g. "2.8 YRS" or "3 YRS").
 */
export function formatCompactYears(totalMonths: number): string {
  if (totalMonths < 12) return `${totalMonths} MOS`;
  const years = totalMonths / 12;
  const rounded = Math.round(years * 10) / 10;
  return Number.isInteger(rounded) ? `${rounded} YRS` : `${rounded.toFixed(1)} YRS`;
}

/**
 * Formats "YYYY-MM" to "Month YYYY" (e.g. "2025-08" -> "August 2025").
 */
export function formatMonthYear(value: string): string {
  const [yearStr, monthStr] = value.split('-');
  const monthName = MONTH_NAMES[Number(monthStr) - 1] ?? '';
  return `${monthName} ${yearStr}`.trim();
}

export function calculateExperienceBreakdown(
  roles: DateInterval[],
  referenceDate: Date = new Date()
) {
  const fullTimeRoles = roles.filter((r) => !r.isInternship);
  const internshipRoles = roles.filter((r) => r.isInternship);

  return {
    fullTimeMonths: calculateTotalMonths(fullTimeRoles, referenceDate),
    internshipMonths: calculateTotalMonths(internshipRoles, referenceDate),
    fullTimeSinceLabel: getEarliestStartLabel(fullTimeRoles),
  };
}

export function getEarliestStartLabel(roles: DateInterval[]): string {
  if (roles.length === 0) return '';
  const earliest = roles
    .map((r) => r.startDate)
    .sort((a, b) => parseYearMonthIndex(a) - parseYearMonthIndex(b))[0];
  const [yearStr, monthStr] = earliest.split('-');
  const shortMonth = (MONTH_NAMES[Number(monthStr) - 1] ?? '').slice(0, 3);
  return `${shortMonth} ${yearStr}`;
}
