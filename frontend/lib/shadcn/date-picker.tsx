import * as React from "react"
import { CalendarIcon, X } from "lucide-react"

import { cn } from "./utils"
import { Button } from "./button"
import { Popover, PopoverContent, PopoverTrigger } from "./popover"
import { Calendar, type CalendarProps } from "./calendar"
import { formatDate, isDateDisabled, isValidDate, startOfDay, toIsoDateString } from "./date-utils"

interface DatePickerProps
  extends Pick<
    CalendarProps,
    "locale" | "weekStartsOn" | "captionLayout" | "minDate" | "maxDate" | "disabledDate"
  > {
  /** Selected date. Pass onChange to update it when the user picks or clears a date. */
  value?: Date | undefined
  onChange?: ((date: Date | undefined) => void) | undefined
  placeholder?: string | undefined
  disabled?: boolean | undefined
  className?: string | undefined
  id?: string | undefined
  /** Adds a hidden form input with the selected date as YYYY-MM-DD. */
  name?: string | undefined
  align?: "start" | "center" | "end" | undefined
}

/**
 * Date field with a calendar popover. Keep a persistent field label or operator text outside
 * the trigger (for example a Label pointing at the id) so the field's meaning stays visible
 * after a date is selected.
 */
function DatePicker({
  value,
  onChange,
  placeholder = "Pick a date",
  disabled = false,
  className,
  id,
  name,
  locale,
  weekStartsOn,
  captionLayout = "label",
  align = "start",
  minDate,
  maxDate,
  disabledDate,
}: DatePickerProps) {
  const triggerRef = React.useRef<HTMLButtonElement>(null)
  const [open, setOpen] = React.useState(false)
  const selectedDate = isValidDate(value) ? startOfDay(value) : undefined
  const today = startOfDay(new Date())
  const isTodayDisabled = isDateDisabled(today, minDate, maxDate, disabledDate)

  React.useEffect(() => {
    if (disabled && open) {
      setOpen(false)
    }
  }, [disabled, open])

  const handleSelect = (date: Date) => {
    onChange?.(startOfDay(date))
    setOpen(false)
  }

  const handleClear = () => {
    onChange?.(undefined)
    setOpen(false)
    triggerRef.current?.focus()
  }

  const handleToday = () => {
    if (isTodayDisabled) {
      return
    }
    handleSelect(today)
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <div className={cn("relative", className)}>
        <PopoverTrigger asChild>
          <Button
            ref={triggerRef}
            id={id}
            type="button"
            variant="outline"
            disabled={disabled}
            className={cn(
              "w-full justify-start px-density-md text-left font-normal",
              selectedDate !== undefined && "pr-9"
            )}
          >
            <CalendarIcon className="opacity-70" aria-hidden="true" />
            <span className={cn("truncate", selectedDate === undefined && "text-muted-foreground")}>
              {selectedDate !== undefined ? formatDate(selectedDate, locale) : placeholder}
            </span>
          </Button>
        </PopoverTrigger>
        {selectedDate !== undefined && !disabled ? (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Clear date"
            onClick={handleClear}
            className="absolute right-1.5 top-1/2 z-10 h-7 w-7 -translate-y-1/2"
          >
            <X aria-hidden="true" />
          </Button>
        ) : null}
        {name !== undefined ? (
          <input
            type="hidden"
            name={name}
            disabled={disabled}
            value={selectedDate !== undefined ? toIsoDateString(selectedDate) : ""}
          />
        ) : null}
      </div>
      <PopoverContent align={align} sideOffset={4} className="w-auto p-density-md">
        <Calendar
          selected={selectedDate}
          onSelect={handleSelect}
          locale={locale}
          weekStartsOn={weekStartsOn}
          captionLayout={captionLayout}
          minDate={minDate}
          maxDate={maxDate}
          disabledDate={disabledDate}
        />
        <div className="mt-density-sm flex items-center justify-between gap-density-sm border-t pt-density-sm">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            disabled={selectedDate === undefined}
            onClick={handleClear}
            className="h-8 px-density-sm"
          >
            Clear
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={isTodayDisabled}
            onClick={handleToday}
            className="h-8 px-density-sm"
          >
            Today
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  )
}
DatePicker.displayName = "DatePicker"

export { DatePicker, type DatePickerProps }