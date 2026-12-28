import * as React from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

import { cn } from "./utils"
import { Button } from "./button"
import { NativeSelect } from "./native-select"
import {
  addDays,
  addMonths,
  formatDayAriaLabel,
  formatMonthYear,
  getCalendarDays,
  getDaysInMonth,
  getFirstDayOfWeek,
  getMonthNames,
  getWeekdayLabels,
  isAfterDay,
  isBeforeDay,
  isDateDisabled,
  isSameDay,
  isSameMonth,
  isValidDate,
  normalizeWeekStartsOn,
  startOfDay,
  startOfMonth,
  toIsoDateString,
} from "./date-utils"

interface CalendarProps {
  selected?: Date | undefined
  onSelect?: ((date: Date) => void) | undefined
  month?: Date | undefined
  onMonthChange?: ((month: Date) => void) | undefined
  defaultMonth?: Date | undefined
  locale?: string | undefined
  weekStartsOn?: number | undefined
  captionLayout?: "label" | "dropdown" | undefined
  showOutsideDays?: boolean | undefined
  minDate?: Date | undefined
  maxDate?: Date | undefined
  disabledDate?: ((date: Date) => boolean) | undefined
  className?: string | undefined
}

function getInitialViewDate(
  selected?: Date,
  month?: Date,
  defaultMonth?: Date,
  minDate?: Date,
  maxDate?: Date
): Date {
  if (isValidDate(month)) {
    return startOfMonth(month)
  }
  if (isValidDate(selected)) {
    return startOfMonth(selected)
  }
  if (isValidDate(defaultMonth)) {
    return startOfMonth(defaultMonth)
  }
  return startOfMonth(clampToDateRange(new Date(), minDate, maxDate))
}

function isDomNode(value: unknown): value is Node {
  return typeof value === "object" && value !== null && "nodeType" in value
}

function findEnabledDateInDirection(
  target: Date,
  direction: 1 | -1,
  minDate?: Date,
  maxDate?: Date,
  disabledDate?: (date: Date) => boolean
): Date | undefined {
  let candidate = target
  for (let step = 0; step <= 366; step += 1) {
    if (direction === 1 && maxDate !== undefined && isAfterDay(candidate, maxDate)) {
      return undefined
    }
    if (direction === -1 && minDate !== undefined && isBeforeDay(candidate, minDate)) {
      return undefined
    }
    if (!isDateDisabled(candidate, minDate, maxDate, disabledDate)) {
      return candidate
    }
    candidate = addDays(candidate, direction)
  }
  return undefined
}

function findEnabledDate(
  target: Date,
  origin: Date,
  minDate?: Date,
  maxDate?: Date,
  disabledDate?: (date: Date) => boolean
): Date | undefined {
  if (!isDateDisabled(target, minDate, maxDate, disabledDate)) {
    return target
  }
  const forward = isAfterDay(target, origin)
  const backward = isBeforeDay(target, origin)
  if (!forward && !backward) {
    return undefined
  }
  return findEnabledDateInDirection(target, forward ? 1 : -1, minDate, maxDate, disabledDate)
}

function clampToDateRange(date: Date, minDate?: Date, maxDate?: Date): Date {
  if (minDate !== undefined && isBeforeDay(date, minDate)) {
    return startOfDay(minDate)
  }
  if (maxDate !== undefined && isAfterDay(date, maxDate)) {
    return startOfDay(maxDate)
  }
  return date
}

function findMonthJumpTarget(
  target: Date,
  direction: 1 | -1,
  minDate?: Date,
  maxDate?: Date,
  disabledDate?: (date: Date) => boolean
): Date | undefined {
  const preferred = findEnabledDateInDirection(target, direction, minDate, maxDate, disabledDate)
  if (preferred !== undefined) {
    return preferred
  }
  return findEnabledDateInDirection(target, direction === 1 ? -1 : 1, minDate, maxDate, disabledDate)
}

const Calendar = React.forwardRef<HTMLDivElement, CalendarProps>(
  (
    {
      selected,
      onSelect,
      month,
      onMonthChange,
      defaultMonth,
      locale,
      weekStartsOn,
      captionLayout = "label",
      showOutsideDays = true,
      minDate,
      maxDate,
      disabledDate,
      className,
    },
    ref
  ) => {
    const selectedDay = isValidDate(selected) ? startOfDay(selected) : undefined
    const minDay = isValidDate(minDate) ? startOfDay(minDate) : undefined
    const maxDay = isValidDate(maxDate) ? startOfDay(maxDate) : undefined
    const controlledMonth = isValidDate(month) ? startOfMonth(month) : undefined
    const today = startOfDay(new Date())
    const [internalMonth, setInternalMonth] = React.useState<Date>(() =>
      getInitialViewDate(selectedDay, controlledMonth, defaultMonth, minDay, maxDay)
    )
    const viewDate = controlledMonth ?? internalMonth
    const weekStart = normalizeWeekStartsOn(weekStartsOn ?? getFirstDayOfWeek(locale))
    const [focusedDate, setFocusedDate] = React.useState<Date>(() =>
      selectedDay !== undefined ? selectedDay : isSameMonth(today, viewDate) ? today : viewDate
    )
    const selectedTimestamp = selectedDay?.getTime()

    React.useEffect(() => {
      if (selectedDay === undefined) {
        return
      }
      setFocusedDate(selectedDay)
      if (controlledMonth === undefined) {
        setInternalMonth(startOfMonth(selectedDay))
      }
    }, [selectedTimestamp])

    const days = React.useMemo(() => getCalendarDays(viewDate, weekStart), [viewDate, weekStart])
    const weekdayLabels = React.useMemo(() => getWeekdayLabels(locale, weekStart), [locale, weekStart])
    const hasWideWeekdayLabels = weekdayLabels.some((label) => label.length > 2)
    const monthNames = React.useMemo(() => getMonthNames(locale), [locale])
    const gridRef = React.useRef<HTMLDivElement>(null)
    const pendingFocusRef = React.useRef(false)

    const changeMonth = React.useCallback(
      (nextMonth: Date) => {
        const normalized = startOfMonth(nextMonth)
        if (controlledMonth === undefined) {
          setInternalMonth(normalized)
        }
        onMonthChange?.(normalized)
      },
      [controlledMonth, onMonthChange]
    )

    const goToDay = React.useCallback(
      (target: Date) => {
        const day = startOfDay(target)
        setFocusedDate(day)
        if (!isSameMonth(day, viewDate)) {
          changeMonth(day)
        }
        return day
      },
      [changeMonth, viewDate]
    )

    const focusDate = React.useCallback(
      (target: Date) => {
        goToDay(target)
        pendingFocusRef.current = true
      },
      [goToDay]
    )

    React.useEffect(() => {
      if (!pendingFocusRef.current) {
        return
      }
      const iso = toIsoDateString(focusedDate)
      const target = gridRef.current?.querySelector<HTMLButtonElement>('[data-date="' + iso + '"]')
      if (target === null || target === undefined) {
        return
      }
      pendingFocusRef.current = false
      target.focus()
    }, [focusedDate, viewDate])

    const handleBlur = (event: React.FocusEvent<HTMLDivElement>) => {
      if (!pendingFocusRef.current) {
        return
      }
      const nextFocus = event.relatedTarget
      if (isDomNode(nextFocus) && event.currentTarget.contains(nextFocus)) {
        return
      }
      pendingFocusRef.current = false
    }

    const selectDate = React.useCallback(
      (date: Date) => {
        onSelect?.(goToDay(date))
      },
      [goToDay, onSelect]
    )

    const navigateMonth = (offset: number) => {
      const target = addMonths(viewDate, offset)
      const base = isSameMonth(focusedDate, viewDate) ? focusedDate : viewDate
      setFocusedDate(addMonths(base, offset))
      changeMonth(target)
    }

    const setViewMonth = (year: number, monthIndex: number) => {
      const target = new Date(year, monthIndex, 1)
      if (isSameMonth(target, viewDate)) {
        return
      }
      setFocusedDate((current) => {
        const base = isSameMonth(current, viewDate) ? current : viewDate
        const day = Math.min(base.getDate(), getDaysInMonth(year, monthIndex))
        return new Date(year, monthIndex, day)
      })
      changeMonth(target)
    }

    const selectYear = (year: number) => {
      let monthIndex = viewDate.getMonth()
      if (minDay !== undefined && year === minDay.getFullYear() && monthIndex < minDay.getMonth()) {
        monthIndex = minDay.getMonth()
      }
      if (maxDay !== undefined && year === maxDay.getFullYear() && monthIndex > maxDay.getMonth()) {
        monthIndex = maxDay.getMonth()
      }
      setViewMonth(year, monthIndex)
    }

    const minMonthValue =
      minDay === undefined ? undefined : minDay.getFullYear() * 12 + minDay.getMonth()
    const maxMonthValue =
      maxDay === undefined ? undefined : maxDay.getFullYear() * 12 + maxDay.getMonth()
    const isMonthDisabled = (year: number, monthIndex: number) => {
      const monthValue = year * 12 + monthIndex
      return (
        (minMonthValue !== undefined && monthValue < minMonthValue) ||
        (maxMonthValue !== undefined && monthValue > maxMonthValue)
      )
    }

    const handleDayKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, date: Date) => {
      let target: Date
      let monthJumpDirection: 1 | -1 | undefined
      switch (event.key) {
        case "ArrowLeft":
          target = addDays(date, -1)
          break
        case "ArrowRight":
          target = addDays(date, 1)
          break
        case "ArrowUp":
          target = addDays(date, -7)
          break
        case "ArrowDown":
          target = addDays(date, 7)
          break
        case "Home": {
          const offset = (date.getDay() - weekStart + 7) % 7
          target = addDays(date, -offset)
          break
        }
        case "End": {
          const offset = (date.getDay() - weekStart + 7) % 7
          target = addDays(date, 6 - offset)
          break
        }
        case "PageUp":
          monthJumpDirection = -1
          target = clampToDateRange(addMonths(date, event.shiftKey ? -12 : -1), minDay, maxDay)
          break
        case "PageDown":
          monthJumpDirection = 1
          target = clampToDateRange(addMonths(date, event.shiftKey ? 12 : 1), minDay, maxDay)
          break
        default:
          return
      }
      event.preventDefault()
      const enabled =
        monthJumpDirection !== undefined
          ? findMonthJumpTarget(target, monthJumpDirection, minDay, maxDay, disabledDate)
          : findEnabledDate(target, date, minDay, maxDay, disabledDate)
      if (enabled !== undefined) {
        focusDate(enabled)
      }
    }

    const previousMonth = addMonths(viewDate, -1)
    const nextMonth = addMonths(viewDate, 1)
    const previousMonthEnd = new Date(previousMonth.getFullYear(), previousMonth.getMonth() + 1, 0)
    const previousDisabled = minDay !== undefined && isBeforeDay(previousMonthEnd, minDay)
    const nextDisabled = maxDay !== undefined && isAfterDay(nextMonth, maxDay)
    const currentYear = viewDate.getFullYear()
    const minYear = minDay?.getFullYear() ?? currentYear - 100
    const maxYear = maxDay?.getFullYear() ?? currentYear + 100
    const firstYear = Math.min(minYear, currentYear)
    const lastYear = Math.max(maxYear, currentYear)
    const years = React.useMemo(() => {
      const result: number[] = []
      for (let year = firstYear; year <= lastYear; year += 1) {
        result.push(year)
      }
      return result
    }, [firstYear, lastYear])

    const monthYearLabel = formatMonthYear(viewDate, locale)
    const focusableDays = days.filter(
      (day) =>
        (showOutsideDays || !day.isOutside) && !isDateDisabled(day.date, minDay, maxDay, disabledDate)
    )
    const tabbableDay =
      focusableDays.find((day) => isSameDay(day.date, focusedDate)) ??
      focusableDays.find((day) => selectedDay !== undefined && isSameDay(day.date, selectedDay)) ??
      focusableDays.find((day) => isSameDay(day.date, today)) ??
      focusableDays.find((day) => !day.isOutside) ??
      focusableDays[0]
    const tabbableIso = tabbableDay === undefined ? "" : toIsoDateString(tabbableDay.date)

    return (
      <div ref={ref} className={cn("w-fit select-none", className)} onBlur={handleBlur}>
        <div className="flex items-center justify-between gap-1 pb-density-sm">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Previous month"
            disabled={previousDisabled}
            onClick={() => navigateMonth(-1)}
            className="h-8 w-8 shrink-0"
          >
            <ChevronLeft aria-hidden="true" />
          </Button>
          {captionLayout === "dropdown" ? (
            <div className="flex min-w-0 flex-1 items-center justify-center gap-1">
              <NativeSelect
                aria-label="Month"
                className="h-8 min-w-0 flex-1 py-0 pl-1 pr-6 text-sm"
                value={String(viewDate.getMonth())}
                onChange={(event) => setViewMonth(currentYear, Number(event.target.value))}
              >
                {monthNames.map((name, index) => (
                  <option key={name} value={index} disabled={isMonthDisabled(currentYear, index)}>
                    {name}
                  </option>
                ))}
              </NativeSelect>
              <NativeSelect
                aria-label="Year"
                className="h-8 w-[4.5rem] shrink-0 py-0 pl-1 pr-6 text-sm"
                value={String(currentYear)}
                onChange={(event) => selectYear(Number(event.target.value))}
              >
                {years.map((year) => (
                  <option
                    key={year}
                    value={year}
                    disabled={
                      (minDay !== undefined && year < minDay.getFullYear()) ||
                      (maxDay !== undefined && year > maxDay.getFullYear())
                    }
                  >
                    {year}
                  </option>
                ))}
              </NativeSelect>
            </div>
          ) : (
            <div className="flex-1 text-center text-sm font-medium" aria-live="polite">
              {monthYearLabel}
            </div>
          )}
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Next month"
            disabled={nextDisabled}
            onClick={() => navigateMonth(1)}
            className="h-8 w-8 shrink-0"
          >
            <ChevronRight aria-hidden="true" />
          </Button>
        </div>
        <div className="grid grid-cols-7 gap-1 pb-density-xs" aria-hidden="true">
          {weekdayLabels.map((label, index) => (
            <div
              key={label + "-" + index}
              className={cn(
                "flex h-8 w-8 items-center justify-center font-normal text-muted-foreground",
                hasWideWeekdayLabels ? "text-[0.625rem]" : "text-xs"
              )}
            >
              {label}
            </div>
          ))}
        </div>
        <div ref={gridRef} className="grid grid-cols-7 gap-1" role="group" aria-label={monthYearLabel}>
          {days.map((day) => {
            const iso = toIsoDateString(day.date)
            if (day.isOutside && !showOutsideDays) {
              return <div key={iso} className="h-8 w-8" aria-hidden="true" />
            }
            const isSelected = selectedDay !== undefined && isSameDay(day.date, selectedDay)
            const isToday = isSameDay(day.date, today)
            const isUnavailable = isDateDisabled(day.date, minDay, maxDay, disabledDate)
            return (
              <button
                key={iso}
                type="button"
                data-date={iso}
                tabIndex={iso === tabbableIso ? 0 : -1}
                aria-label={formatDayAriaLabel(day.date, locale)}
                aria-pressed={isSelected}
                aria-current={isToday ? "date" : undefined}
                disabled={isUnavailable}
                onClick={() => selectDate(day.date)}
                onKeyDown={(event) => handleDayKeyDown(event, day.date)}
                className={cn(
                  "inline-flex h-8 w-8 items-center justify-center rounded-md p-0 text-sm font-normal transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
                  day.isOutside && "text-muted-foreground",
                  !isSelected && !isToday && "hover:bg-accent hover:text-accent-foreground",
                  isToday && !isSelected && "bg-accent font-semibold text-accent-foreground",
                  isSelected &&
                    "bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-offset-background"
                )}
              >
                {day.date.getDate()}
              </button>
            )
          })}
        </div>
      </div>
    )
  }
)
Calendar.displayName = "Calendar"

export { Calendar, type CalendarProps }