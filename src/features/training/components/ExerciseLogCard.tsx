import { ChevronRight } from "lucide-react"
import { useTranslation } from "react-i18next"

import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import { SetRow } from "./SetRow"

export interface ExerciseLogCardProps {
  name: string
  unit: string
  targetSets: number
  repRange?: [number, number]
  /** Entered weight per set (index 0 = set 1), "" when blank. */
  values: string[]
  lasts: (number | undefined)[]
  onSetChange: (setIndex: number, value: string) => void
  /** The slot's primary exercise followed by its alternatives; a switcher shows when > 1. */
  options: { id: string; name: string }[]
  selectedId: string
  /** Set while an alternative is selected — the planned exercise it stands in for. */
  primaryName?: string
  onSelect: (exerciseId: string) => void
}

export function ExerciseLogCard({
  name,
  unit,
  targetSets,
  repRange,
  values,
  lasts,
  onSetChange,
  options,
  selectedId,
  primaryName,
  onSelect,
}: ExerciseLogCardProps) {
  const { t } = useTranslation()
  const done = values.filter((v) => v !== "").length
  const complete = done === targetSets

  return (
    <div className="rounded-lg border border-border bg-surface p-4 shadow-card">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div className="min-w-0">
          {options.length > 1 ? (
            <DropdownMenu>
              {/* The ::before extends the hit area to the 48px tap minimum without shifting layout. */}
              <DropdownMenuTrigger
                className="group relative max-w-full rounded-sm text-left text-h3 font-semibold outline-none before:absolute before:-inset-x-2 before:-inset-y-2.5 before:content-[''] focus-visible:ring-3 focus-visible:ring-primary-soft"
                aria-label={t("log.switchExercise", { name })}
              >
                {name}
                <ChevronRight
                  aria-hidden="true"
                  className="ml-1 inline-block size-5 align-[-0.2em] text-muted-foreground transition-transform duration-200 group-data-[state=open]:rotate-90"
                />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-auto max-w-(--radix-dropdown-menu-content-available-width)">
                <DropdownMenuLabel>{t("log.switchTitle")}</DropdownMenuLabel>
                <DropdownMenuRadioGroup value={selectedId} onValueChange={onSelect}>
                  {options.map((o, i) => (
                    <DropdownMenuRadioItem key={o.id} value={o.id} className="min-h-12 text-body">
                      <span className="min-w-0">
                        <span className="block">{o.name}</span>
                        <span className="block text-caption text-subtle">
                          {i === 0 ? t("log.planned") : t("log.alternative")}
                        </span>
                      </span>
                    </DropdownMenuRadioItem>
                  ))}
                </DropdownMenuRadioGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="text-h3 font-semibold">{name}</div>
          )}
          {primaryName && (
            <div className="mt-0.5 text-caption text-primary">
              {t("log.insteadOf", { name: primaryName })}
            </div>
          )}
          <div className="mt-0.5 font-mono text-caption text-subtle">
            {repRange
              ? t("log.setsRepRange", {
                  sets: targetSets,
                  low: repRange[0],
                  high: repRange[1],
                })
              : t("log.setsOnly", { sets: targetSets })}
          </div>
        </div>
        <Badge variant={complete ? "tallyDone" : "tally"}>
          {done}/{targetSets}
        </Badge>
      </div>

      <div className="@container flex flex-col gap-2.5">
        {Array.from({ length: targetSets }, (_, i) => (
          <SetRow
            key={i}
            index={i + 1}
            last={lasts[i]}
            value={values[i] ?? ""}
            unit={unit}
            onChange={(v) => onSetChange(i, v)}
          />
        ))}
      </div>
    </div>
  )
}
