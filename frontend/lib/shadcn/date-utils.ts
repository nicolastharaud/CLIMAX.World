export interface CalendarDay {
  date: Date
  isOutside: boolean
}

export function isValidDate(date: unknown): date is Date {
  return date instanceof Date && !Number.isNaN(date.getTime())
}

export function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

export function startOfMonth(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), 1)
}

export function isSameDay(left: Date, right: Date): boolean {
  return (
    left.getFullYear() === right.getFullYear() &&
    left.getMonth() === right.getMonth() &&
    left.getDate() === right.getDate()
  )
}

export function isSameMonth(left: Date, right: Date): boolean {
  return left.getFullYear() === right.getFullYear() && left.getMonth() === right.getMonth()
}

export function isBeforeDay(left: Date, right: Date): boolean {
  return startOfDay(left).getTime() < startOfDay(right).getTime()
}

export function isAfterDay(left: Date, right: Date): boolean {
  return startOfDay(left).getTime() > startOfDay(right).getTime()
}

export function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate()
}

export function addDays(date: Date, amount: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + amount)
}

export function addMonths(date: Date, amount: number): Date {
  const target = new Date(date.getFullYear(), date.getMonth() + amount, 1)
  const day = Math.min(date.getDate(), getDaysInMonth(target.getFullYear(), target.getMonth()))
  return new Date(target.getFullYear(), target.getMonth(), day)
}

export function normalizeWeekStartsOn(weekStartsOn: number): number {
  if (!Number.isFinite(weekStartsOn)) {
    return 0
  }
  return ((Math.trunc(weekStartsOn) % 7) + 7) % 7
}

function readFirstDay(value: unknown): number | undefined {
  if (typeof value !== "object" || value === null || !("firstDay" in value)) {
    return undefined
  }
  const firstDay = value["firstDay"]
  if (typeof firstDay !== "number" || !Number.isFinite(firstDay) || firstDay < 1 || firstDay > 7) {
    return undefined
  }
  // Intl uses 1 (Monday) through 7 (Sunday); Date#getDay uses 0 (Sunday) through 6 (Saturday).
  return firstDay % 7
}

export function getFirstDayOfWeek(locale?: string): number {
  try {
    const resolvedLocale = locale ?? new Intl.DateTimeFormat().resolvedOptions().locale
    const localeInfo: unknown = new Intl.Locale(resolvedLocale)
    if (typeof localeInfo !== "object" || localeInfo === null) {
      return 0
    }
    if ("weekInfo" in localeInfo) {
      return readFirstDay(localeInfo["weekInfo"]) ?? 0
    }
    if ("getWeekInfo" in localeInfo) {
      const getWeekInfo = localeInfo["getWeekInfo"]
      if (typeof getWeekInfo === "function") {
        return readFirstDay(getWeekInfo.call(localeInfo)) ?? 0
      }
    }
  } catch {
    // Invalid locale tags fall back to Sunday.
  }
  return 0
}

export function getCalendarDays(viewDate: Date, weekStartsOn: number): CalendarDay[] {
  const year = viewDate.getFullYear()
  const month = viewDate.getMonth()
  const firstOfMonth = new Date(year, month, 1)
  const weekStart = normalizeWeekStartsOn(weekStartsOn)
  const leadingDays = (firstOfMonth.getDay() - weekStart + 7) % 7
  const gridStart = addDays(firstOfMonth, -leadingDays)
  return Array.from({ length: 42 }, (_, index) => {
    const date = addDays(gridStart, index)
    return { date, isOutside: date.getMonth() !== month }
  })
}

export function toIsoDateString(date: Date): string {
  const year = String(date.getFullYear()).padStart(4, "0")
  const month = String(date.getMonth() + 1).padStart(2, "0")
  const day = String(date.getDate()).padStart(2, "0")
  return year + "-" + month + "-" + day
}

const formatterCache = new Map<string, Intl.DateTimeFormat>()

function getFormatter(
  formatName: string,
  options: Intl.DateTimeFormatOptions,
  locale?: string
): Intl.DateTimeFormat {
  const cacheKey = formatName + "|" + (locale ?? "")
  const cached = formatterCache.get(cacheKey)
  if (cached !== undefined) {
    return cached
  }
  let formatter: Intl.DateTimeFormat
  try {
    formatter = new Intl.DateTimeFormat(locale, options)
  } catch {
    formatter = new Intl.DateTimeFormat(undefined, options)
  }
  formatterCache.set(cacheKey, formatter)
  return formatter
}

const DATE_OPTIONS: Intl.DateTimeFormatOptions = {
  year: "numeric",
  month: "long",
  day: "numeric",
  calendar: "gregory",
}

const MONTH_YEAR_OPTIONS: Intl.DateTimeFormatOptions = {
  month: "long",
  year: "numeric",
  calendar: "gregory",
}

const DAY_ARIA_LABEL_OPTIONS: Intl.DateTimeFormatOptions = {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric",
  calendar: "gregory",
}

const MONTH_OPTIONS: Intl.DateTimeFormatOptions = {
  month: "long",
  calendar: "gregory",
}

const WEEKDAY_OPTIONS: Intl.DateTimeFormatOptions = {
  weekday: "short",
  calendar: "gregory",
}

export function formatDate(date: Date, locale?: string): string {
  return getFormatter("date", DATE_OPTIONS, locale).format(date)
}

export function formatMonthYear(date: Date, locale?: string): string {
  return getFormatter("monthYear", MONTH_YEAR_OPTIONS, locale).format(date)
}

export function formatDayAriaLabel(date: Date, locale?: string): string {
  return getFormatter("dayAriaLabel", DAY_ARIA_LABEL_OPTIONS, locale).format(date)
}

export function getMonthNames(locale?: string): string[] {
  const formatter = getFormatter("month", MONTH_OPTIONS, locale)
  return Array.from({ length: 12 }, (_, month) => formatter.format(new Date(2021, month, 1)))
}

export function getWeekdayLabels(locale?: string, weekStartsOn = 0): string[] {
  const referenceSunday = new Date(2021, 0, 3)
  const weekStart = normalizeWeekStartsOn(weekStartsOn)
  const formatter = getFormatter("weekday", WEEKDAY_OPTIONS, locale)
  const shortLabels = Array.from({ length: 7 }, (_, index) => {
    const date = addDays(referenceSunday, (weekStart + index) % 7)
    const shortName = formatter.format(date)
    return shortName.endsWith(".") ? shortName.slice(0, -1) : shortName
  })
  const compactLabels = shortLabels.map((label) => label.slice(0, 2))
  if (
    compactLabels.every((label) => label.length > 0) &&
    new Set(compactLabels).size === compactLabels.length
  ) {
    return compactLabels
  }
  return shortLabels
}

export function isDateDisabled(
  date: Date,
  minDate?: Date,
  maxDate?: Date,
  disabledDate?: (date: Date) => boolean
): boolean {
  const day = startOfDay(date)
  if (isValidDate(minDate) && isBeforeDay(day, minDate)) {
    return true
  }
  if (isValidDate(maxDate) && isAfterDay(day, maxDate)) {
    return true
  }
  return disabledDate ? disabledDate(day) : false
}