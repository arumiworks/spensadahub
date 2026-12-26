import { useQuery } from "@tanstack/react-query";
import { ChevronLeft, ChevronRight, ListFilter } from "lucide-react";
import { useMemo, useState } from "react";
import { ACADEMIC_MONTHS, formatWibRange } from "../../shared/lib/wib";
import { PageHeader } from "../components/ui/ConsolePrimitives";
import { PriorityBadge, TaskStatusBadge } from "../components/ui/StatusBadge";
import { apiRequest } from "../lib/api";
import { useAppSession } from "../lib/auth-context";
import { useRouter } from "../lib/router";

interface CalendarPayload {
  todayWib: string;
  academicYear: {
    id: string;
    name: string;
    startDate: string;
    endDate: string;
  } | null;
  events: Array<{
    id: string;
    code: string;
    title: string;
    slug: string;
    startDate: string;
    endDate: string;
    priority: string;
    categoryName: string;
    picName: string | null;
    totalTasks: number;
    doneTasks: number;
    overdueTasks: number;
    progressPct: number;
  }>;
  deadlines: Array<{
    id: string;
    eventId: string;
    eventSlug: string;
    eventTitle: string;
    title: string;
    deadlineDate: string;
    status: string;
    effectiveStatus: string;
    urgencyLabel: string;
    picName: string;
  }>;
}

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export function CalendarPage() {
  const { selectedYearId } = useAppSession();
  const { navigate } = useRouter();

  const [viewMode, setViewMode] = useState<"month" | "timeline">("timeline");
  const [showDeadlines, setShowDeadlines] = useState(true);
  const [activeMonthIdx, setActiveMonthIdx] = useState(5);

  const { data, isLoading } = useQuery({
    queryKey: ["calendar-view", selectedYearId],
    queryFn: () =>
      apiRequest<CalendarPayload>(
        `/api/events/calendar?academicYearId=${encodeURIComponent(selectedYearId)}`,
      ),
    enabled: Boolean(selectedYearId),
  });

  const startYear = Number((data?.academicYear?.startDate ?? "2026-07-01").slice(0, 4));
  const selectedMonthMeta = ACADEMIC_MONTHS[activeMonthIdx] ?? ACADEMIC_MONTHS[0];
  const calendarYear = selectedMonthMeta.month >= 7 ? startYear : startYear + 1;

  const monthGridDays = useMemo(() => {
    const firstDay = new Date(Date.UTC(calendarYear, selectedMonthMeta.month - 1, 1));
    const daysInMonth = new Date(Date.UTC(calendarYear, selectedMonthMeta.month, 0)).getUTCDate();
    const startOffset = (firstDay.getUTCDay() + 6) % 7;

    const cells: Array<{ dateStr: string | null; dayNum: number | null }> = [];
    for (let i = 0; i < startOffset; i++) cells.push({ dateStr: null, dayNum: null });
    for (let d = 1; d <= daysInMonth; d++) {
      const dateStr = `${calendarYear}-${String(selectedMonthMeta.month).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
      cells.push({ dateStr, dayNum: d });
    }
    return cells;
  }, [calendarYear, selectedMonthMeta.month]);

  const monthPrefix = `${calendarYear}-${String(selectedMonthMeta.month).padStart(2, "0")}`;
  const eventsInActiveMonth = (data?.events ?? []).filter(
    (ev) => ev.startDate.startsWith(monthPrefix) || ev.endDate.startsWith(monthPrefix),
  );
  const deadlinesInActiveMonth = showDeadlines
    ? (data?.deadlines ?? []).filter((d) => d.deadlineDate.startsWith(monthPrefix))
    : [];

  return (
    <div className="min-w-0 space-y-6">
      <PageHeader
        title={`Calendar ${data?.academicYear?.name ?? "2026/2027"}`}
        actions={
          <>
            <label className="inline-flex min-h-10 cursor-pointer items-center gap-2 bg-white px-3 text-[14px] text-[#161616]">
              <input
                type="checkbox"
                checked={showDeadlines}
                onChange={(e) => setShowDeadlines(e.target.checked)}
                className="h-4 w-4 accent-[#0f62fe]"
              />
              Show deadlines
            </label>

            <div className="ds-segmented max-w-full overflow-x-auto">
              <button
                type="button"
                onClick={() => setViewMode("timeline")}
                className={viewMode === "timeline" ? "ds-seg-btn ds-seg-btn-active" : "ds-seg-btn"}
              >
                Timeline
              </button>
              <button
                type="button"
                onClick={() => setViewMode("month")}
                className={viewMode === "month" ? "ds-seg-btn ds-seg-btn-active" : "ds-seg-btn"}
              >
                Month
              </button>
            </div>
          </>
        }
      />

      {isLoading ? (
        <div className="h-96 animate-pulse border border-[#E0E0E0] bg-[#E8E8E8]" />
      ) : viewMode === "timeline" ? (
        /* Mode 1: 12-Month Academic Timeline (July -> June) */
        <div className="grid min-w-0 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {ACADEMIC_MONTHS.map((m, idx) => {
            const yr = m.month >= 7 ? startYear : startYear + 1;
            const prefix = `${yr}-${String(m.month).padStart(2, "0")}`;
            const monthEvents = (data?.events ?? []).filter(
              (ev) => ev.startDate.startsWith(prefix) || ev.endDate.startsWith(prefix),
            );
            const monthDeadlines = showDeadlines
              ? (data?.deadlines ?? []).filter((d) => d.deadlineDate.startsWith(prefix))
              : [];

            return (
              <div key={prefix} className="ds-panel flex min-w-0 flex-col p-4">
                <div className="flex items-center justify-between border-b border-[#E0E0E0] pb-2.5">
                  <div>
                    <h2 className="text-[14.5px] font-semibold text-[#161616]">
                      {m.name} {yr}
                    </h2>
                    <p className="font-mono text-[11px] text-[#525252]">
                      {monthEvents.length} {monthEvents.length === 1 ? "event" : "events"}
                      {showDeadlines
                        ? `, ${monthDeadlines.length} ${monthDeadlines.length === 1 ? "deadline" : "deadlines"}`
                        : ""}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveMonthIdx(idx);
                      setViewMode("month");
                    }}
                    className="ds-btn-secondary min-h-[28px] px-2.5 text-[11.5px]"
                  >
                    Open Grid
                  </button>
                </div>

                <div className="mt-3 flex-1 space-y-2">
                  {monthEvents.length === 0 && monthDeadlines.length === 0 ? (
                    <p className="py-4 text-center text-[12px] text-[#6F6F6F]">
                      No scheduled items
                    </p>
                  ) : null}

                  {monthEvents.map((ev) => (
                    <button
                      key={ev.id}
                      type="button"
                      onClick={() => navigate(`/events/${ev.slug}`)}
                      className="block w-full border border-[#E0E0E0] bg-[#F4F4F4] p-2.5 text-left transition-colors hover:border-[#161616] hover:bg-white"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="min-w-0 text-[12px] text-[#525252]">
                          {formatWibRange(ev.startDate, ev.endDate)}
                        </span>
                        <PriorityBadge priority={ev.priority} />
                      </div>
                      <p className="mt-1 text-[13px] font-semibold text-[#161616]">{ev.title}</p>
                      <div className="mt-2 flex items-center justify-between font-mono text-[11px] text-[#525252]">
                        <span>
                          {ev.doneTasks}/{ev.totalTasks} done
                        </span>
                        <span className="font-semibold text-[#161616]">{ev.progressPct}%</span>
                      </div>
                      <div className="ds-progress-track mt-1">
                        <div className="ds-progress-fill" style={{ width: `${ev.progressPct}%` }} />
                      </div>
                    </button>
                  ))}

                  {monthDeadlines.map((dl) => (
                    <button
                      key={dl.id}
                      type="button"
                      onClick={() => navigate(`/events/${dl.eventSlug}`)}
                      className="flex w-full items-center justify-between gap-2 border border-dashed border-[#8D8D8D] bg-white px-2.5 py-2 text-left text-[12px] transition-colors hover:border-[#161616]"
                    >
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-[#161616]">
                          Deadline: {dl.title}
                        </p>
                        <p className="font-mono text-[11px] text-[#525252]">
                          {dl.deadlineDate}, {dl.picName}
                        </p>
                      </div>
                      <TaskStatusBadge status={dl.effectiveStatus} />
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Mode 2: Monthly Calendar Grid (Desktop) & Agenda List (Mobile) */
        <div className="ds-panel space-y-4 p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={activeMonthIdx <= 0}
                onClick={() => setActiveMonthIdx((i) => Math.max(0, i - 1))}
                className="ds-btn-secondary h-9 w-9 p-0"
                aria-label="Previous month"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <h2 className="min-w-[160px] text-center text-[16px] font-semibold text-[#161616]">
                {selectedMonthMeta.name} {calendarYear}
              </h2>
              <button
                type="button"
                disabled={activeMonthIdx >= ACADEMIC_MONTHS.length - 1}
                onClick={() =>
                  setActiveMonthIdx((i) => Math.min(ACADEMIC_MONTHS.length - 1, i + 1))
                }
                className="ds-btn-secondary h-9 w-9 p-0"
                aria-label="Next month"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <div className="flex flex-wrap gap-1">
              {ACADEMIC_MONTHS.map((m, idx) => (
                <button
                  key={m.month}
                  type="button"
                  onClick={() => setActiveMonthIdx(idx)}
                  className={`px-2.5 py-1 font-mono text-[11.5px] font-medium transition-colors ${
                    idx === activeMonthIdx
                      ? "bg-[#161616] text-white"
                      : "border border-[#E0E0E0] bg-[#F4F4F4] text-[#525252] hover:border-[#161616] hover:text-[#161616]"
                  }`}
                >
                  {m.short}
                </button>
              ))}
            </div>
          </div>

          {/* Desktop 7-Column Grid */}
          <div className="hidden md:block">
            <div className="grid grid-cols-7 border-b border-[#E0E0E0] bg-[#F4F4F4] py-2 text-center font-mono text-[11px] font-semibold tracking-wider text-[#525252]">
              {WEEKDAYS.map((w) => (
                <div key={w}>{w}</div>
              ))}
            </div>
            <div className="grid grid-cols-7 divide-x divide-y divide-[#E0E0E0] border-x border-b border-[#E0E0E0]">
              {monthGridDays.map((cell, idx) => {
                if (!cell.dateStr) {
                  return <div key={`empty-${idx}`} className="min-h-[112px] bg-[#F4F4F4]" />;
                }
                const dayEvents = eventsInActiveMonth.filter(
                  (e) => e.startDate <= cell.dateStr! && e.endDate >= cell.dateStr!,
                );
                const dayDeadlines = deadlinesInActiveMonth.filter(
                  (d) => d.deadlineDate === cell.dateStr,
                );
                const isToday = cell.dateStr === data?.todayWib;

                return (
                  <div
                    key={cell.dateStr}
                    className={`min-h-[112px] p-1.5 ${isToday ? "bg-[#F4F4F4]" : "bg-white"}`}
                  >
                    <span
                      className={`inline-flex h-6 w-6 items-center justify-center font-mono text-[11.5px] font-semibold ${
                        isToday ? "bg-[#161616] text-white" : "text-[#525252]"
                      }`}
                    >
                      {cell.dayNum}
                    </span>
                    <div className="mt-1 space-y-1">
                      {dayEvents.map((ev) => (
                        <button
                          key={ev.id}
                          type="button"
                          onClick={() => navigate(`/events/${ev.slug}`)}
                          className="block w-full truncate border border-[#C6C6C6] bg-[#E8E8E8] px-1.5 py-0.5 text-left text-[11px] font-semibold text-[#161616] hover:border-[#161616]"
                          title={ev.title}
                        >
                          {ev.title}
                        </button>
                      ))}
                      {dayDeadlines.map((dl) => (
                        <button
                          key={dl.id}
                          type="button"
                          onClick={() => navigate(`/events/${dl.eventSlug}`)}
                          className={`block w-full truncate border px-1.5 py-0.5 text-left text-[11px] font-medium ${
                            dl.effectiveStatus === "overdue"
                              ? "border-[#161616] bg-[#161616] text-white"
                              : dl.effectiveStatus === "done"
                                ? "border-[#8D8D8D] bg-[#E0E0E0] text-[#525252]"
                                : "border-dashed border-[#161616] bg-white text-[#161616]"
                          }`}
                          title={`Deadline: ${dl.title}`}
                        >
                          DL: {dl.title}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Mobile Responsive Agenda View */}
          <div className="space-y-2.5 md:hidden">
            <p className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#525252]">
              <ListFilter className="h-3.5 w-3.5" /> {selectedMonthMeta.name} {calendarYear} Agenda
            </p>
            {eventsInActiveMonth.length === 0 && deadlinesInActiveMonth.length === 0 ? (
              <p className="border border-[#E0E0E0] bg-[#F4F4F4] p-4 text-center text-[13px] text-[#525252]">
                No scheduled events this month.
              </p>
            ) : null}
            {eventsInActiveMonth.map((ev) => (
              <button
                key={ev.id}
                type="button"
                onClick={() => navigate(`/events/${ev.slug}`)}
                className="block w-full border border-[#E0E0E0] bg-[#F4F4F4] p-3 text-left hover:border-[#161616]"
              >
                <p className="font-mono text-[11px] font-medium text-[#525252]">
                  {formatWibRange(ev.startDate, ev.endDate)}
                </p>
                <p className="mt-0.5 text-[13.5px] font-semibold text-[#161616]">{ev.title}</p>
              </button>
            ))}
            {deadlinesInActiveMonth.map((dl) => (
              <button
                key={dl.id}
                type="button"
                onClick={() => navigate(`/events/${dl.eventSlug}`)}
                className="flex w-full items-center justify-between gap-2 border border-dashed border-[#8D8D8D] bg-white p-3 text-left text-[12px]"
              >
                <div>
                  <p className="font-semibold text-[#161616]">Deadline: {dl.title}</p>
                  <p className="font-mono text-[#525252]">{dl.deadlineDate}</p>
                </div>
                <TaskStatusBadge status={dl.effectiveStatus} />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
