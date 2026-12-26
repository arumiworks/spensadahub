import { useQuery } from "@tanstack/react-query";
import { BarChart3, MessageCircle, Users } from "lucide-react";
import { useState } from "react";
import { formatWibDate } from "../../../shared/lib/wib";
import { TaskSideDrawer } from "../../components/tasks/TaskSideDrawer";
import { MetricStrip, PageHeader } from "../../components/ui/ConsolePrimitives";
import { TaskStatusBadge } from "../../components/ui/StatusBadge";
import { apiRequest } from "../../lib/api";
import { useAppSession } from "../../lib/auth-context";
import { useRouter } from "../../lib/router";

interface DashboardPayload {
  todayWib: string;
  academicYear: { id: string; name: string } | null;
  stats: {
    totalTemplates: number;
    activeTemplates: number;
    totalEvents: number;
    totalTasks: number;
    doneTasks: number;
    inProgressTasks: number;
    inReviewTasks: number;
    todoTasks: number;
    activeDesignTasks: number;
    overdueTasks: number;
    pendingRequests: number;
  };
  monthlyProgress: {
    monthLabel: string;
    total: number;
    done: number;
    pct: number;
  };
  upcomingDeadlines: Array<{
    taskId: string;
    title: string;
    eventId: string;
    eventTitle: string;
    eventSlug: string;
    picName: string;
    deadlineDate: string;
    effectiveStatus: string;
    urgencyLabel: string;
    urgencyTone: "red" | "amber" | "green" | "slate" | "blue";
    whatsappReminderUrl: string | null;
  }>;
  eventProgress: Array<{
    id: string;
    code: string;
    title: string;
    slug: string;
    startDate: string;
    categoryName: string;
    totalTasks: number;
    doneTasks: number;
    overdueTasks: number;
    progressPct: number;
  }>;
  workload: Array<{
    userId: string;
    name: string;
    role: string;
    total: number;
    active: number;
    done: number;
    overdue: number;
  }>;
}

export function AdminDashboardPage() {
  const { selectedYearId } = useAppSession();
  const { navigate } = useRouter();
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);

  const { data, isLoading } = useQuery({
    queryKey: ["admin-dashboard", selectedYearId],
    queryFn: () =>
      apiRequest<DashboardPayload>(
        `/api/admin/dashboard?academicYearId=${encodeURIComponent(selectedYearId)}`,
      ),
    enabled: Boolean(selectedYearId),
  });

  if (isLoading || !data) {
    return <div className="h-96 animate-pulse border border-[#E0E0E0] bg-[#E8E8E8]" />;
  }

  const { stats, monthlyProgress, upcomingDeadlines, eventProgress, workload } = data;

  return (
    <div className="space-y-6">
      <PageHeader
        title="School Publication Dashboard"
        description={`Template readiness summary, AY ${data.academicYear?.name ?? ""} event progress, and deadline queue (WIB: ${formatWibDate(data.todayWib, "long")}).`}
        actions={
          <>
            <button
              type="button"
              onClick={() => navigate("/admin/templates")}
              className="ds-btn-secondary"
            >
              Manage Templates
            </button>
            <button
              type="button"
              onClick={() => navigate("/admin/tasks")}
              className="ds-btn-primary"
            >
              Manage Tasks &amp; Reviews
            </button>
          </>
        }
      />

      {/* Connected 10-Second KPI Strip */}
      <MetricStrip
        columns={4}
        items={[
          {
            label: "Active Templates",
            value: stats.activeTemplates,
            sublabel: `Out of ${stats.totalTemplates} total templates`,
            onClick: () => navigate("/admin/templates"),
          },
          {
            label: "Events This Year",
            value: stats.totalEvents,
            sublabel: `${stats.pendingRequests} teacher requests pending`,
            onClick: () => navigate("/admin/requests"),
          },
          {
            label: "Active Designs / Review",
            value: stats.activeDesignTasks,
            sublabel: `${stats.inReviewTasks} in review, ${stats.doneTasks} done`,
            onClick: () => navigate("/admin/tasks"),
          },
          {
            label: "Overdue Tasks",
            value: stats.overdueTasks,
            sublabel:
              stats.overdueTasks > 0 ? "Needs PIC reminder right away" : "All deadlines on track",
            badge: stats.overdueTasks > 0 ? "Needs attention" : undefined,
            onClick: () => navigate("/admin/tasks"),
          },
        ]}
      />

      {/* Upcoming Deadlines + Monthly/Event Progress */}
      <div className="grid gap-5 lg:grid-cols-12">
        <div className="ds-panel p-5 lg:col-span-6">
          <div className="flex items-center justify-between border-b border-[#E0E0E0] pb-3">
            <h2 className="text-[15px] font-semibold text-[#161616]">Upcoming Deadline Queue</h2>
            <button
              type="button"
              onClick={() => navigate("/admin/tasks")}
              className="text-[12px] font-semibold text-[#161616] hover:underline"
            >
              All Tasks →
            </button>
          </div>

          <div className="mt-3.5 space-y-2">
            {!upcomingDeadlines.length ? (
              <p className="border border-[#E0E0E0] bg-[#F4F4F4] p-5 text-center text-[13px] text-[#525252]">
                No pending deadlines.
              </p>
            ) : (
              upcomingDeadlines.map((dl) => {
                return (
                  <div
                    key={dl.taskId}
                    className="flex flex-wrap items-center justify-between gap-3 border border-[#E0E0E0] bg-[#F4F4F4] p-3 transition-colors hover:border-[#161616] hover:bg-white"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[12px] text-[#525252]">{dl.urgencyLabel}</span>
                        <TaskStatusBadge status={dl.effectiveStatus} />
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedTaskId(dl.taskId)}
                        className="mt-1 block truncate text-left text-[13.5px] font-semibold text-[#161616] hover:underline"
                      >
                        {dl.title}
                      </button>
                      <p className="truncate text-[12px] text-[#525252]">
                        {dl.eventTitle}, PIC:{" "}
                        <strong className="text-[#161616]">{dl.picName}</strong>
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5">
                      {dl.whatsappReminderUrl ? (
                        <a
                          href={dl.whatsappReminderUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ds-btn-secondary min-h-[30px] px-2.5 text-[12px]"
                        >
                          <MessageCircle className="h-3 w-3" /> WA PIC
                        </a>
                      ) : null}
                      <button
                        type="button"
                        onClick={() => setSelectedTaskId(dl.taskId)}
                        className="ds-btn-primary min-h-[30px] px-3 text-[12px]"
                      >
                        Review
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Publication Progress Charts */}
        <div className="space-y-5 lg:col-span-6">
          <div className="ds-panel p-5">
            <div className="flex items-center justify-between border-b border-[#E0E0E0] pb-3">
              <h2 className="flex items-center gap-2 text-[15px] font-semibold text-[#161616]">
                <BarChart3 className="h-4 w-4" /> Monthly Publication Progress
              </h2>
              <span className="ds-code">{monthlyProgress.monthLabel}</span>
            </div>
            <div className="mt-4">
              <div className="flex items-center justify-between font-mono text-[12.5px] font-semibold text-[#161616]">
                <span>
                  {monthlyProgress.done}/{monthlyProgress.total} designs completed this month
                </span>
                <span>{monthlyProgress.pct}%</span>
              </div>
              <div className="ds-progress-track mt-2 h-2">
                <div className="ds-progress-fill" style={{ width: `${monthlyProgress.pct}%` }} />
              </div>
            </div>
          </div>

          <div className="ds-panel p-5">
            <div className="border-b border-[#E0E0E0] pb-3">
              <h2 className="text-[15px] font-semibold text-[#161616]">Progress by Event</h2>
            </div>
            <div className="mt-4 space-y-3">
              {eventProgress.map((ev) => (
                <button
                  key={ev.id}
                  type="button"
                  onClick={() => navigate(`/events/${ev.slug}`)}
                  className="group block w-full text-left"
                >
                  <div className="flex items-center justify-between text-[12.5px] font-semibold">
                    <span className="truncate text-[#161616] group-hover:underline">
                      {ev.title}
                    </span>
                    <span className="ml-2 shrink-0 font-mono text-[11.5px] text-[#525252]">
                      {ev.doneTasks}/{ev.totalTasks} ({ev.progressPct}%)
                    </span>
                  </div>
                  <div className="ds-progress-track mt-1.5">
                    <div className="ds-progress-fill" style={{ width: `${ev.progressPct}%` }} />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* PIC Workload Table */}
      <div className="ds-panel overflow-hidden">
        <div className="flex items-center gap-2 border-b border-[#E0E0E0] px-5 py-3.5">
          <Users className="h-4 w-4 text-[#161616]" />
          <h2 className="text-[15px] font-semibold text-[#161616]">
            Person in Charge (PIC) Workload
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="ds-table">
            <thead>
              <tr>
                <th>Teacher / Staff Name</th>
                <th>Total Tasks</th>
                <th>Active</th>
                <th>Done</th>
                <th>Overdue</th>
              </tr>
            </thead>
            <tbody>
              {workload.map((w) => (
                <tr key={w.userId}>
                  <td className="font-semibold text-[#161616]">{w.name}</td>
                  <td className="font-mono text-[#161616] tabular-nums">{w.total}</td>
                  <td className="font-mono font-medium text-[#161616] tabular-nums">{w.active}</td>
                  <td className="font-mono font-medium text-[#161616] tabular-nums">{w.done}</td>
                  <td>
                    {w.overdue > 0 ? (
                      <span className="bg-[#161616] px-2 py-0.5 font-mono text-[11px] font-semibold text-white">
                        {w.overdue}
                      </span>
                    ) : (
                      <span className="font-mono text-[#8D8D8D]">0</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <TaskSideDrawer taskId={selectedTaskId} onClose={() => setSelectedTaskId(null)} />
    </div>
  );
}
