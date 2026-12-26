import {
  type EventPriority,
  PRIORITY_META,
  ROLE_LABELS,
  TASK_STATUS_META,
  TEMPLATE_STATUS_META,
  type TemplateStatus,
  type UserRole,
} from "../../../shared/constants/school";
import type { TaskDisplayStatus } from "../../../shared/lib/wib";

export function TaskStatusBadge({ status }: { status: string }) {
  const key = (status in TASK_STATUS_META ? status : "todo") as TaskDisplayStatus;
  const meta = TASK_STATUS_META[key];
  if (key === "todo" || key === "done" || key === "cancelled") {
    return <span className="text-[14px] text-[#525252]">{meta.label}</span>;
  }
  return <span className={`ds-tag ${meta.bgClass}`}>{meta.label}</span>;
}

export function TemplateStatusBadge({ status }: { status: string }) {
  const key = (status in TEMPLATE_STATUS_META ? status : "official") as TemplateStatus;
  const meta = TEMPLATE_STATUS_META[key];
  if (key === "official") return null;
  return <span className={`ds-tag ${meta.bgClass}`}>{meta.label}</span>;
}

export function PriorityBadge({ priority }: { priority: string }) {
  const key = (priority in PRIORITY_META ? priority : "normal") as EventPriority;
  const meta = PRIORITY_META[key];
  if (key === "normal") return null;
  return <span className={`ds-tag ${meta.bgClass}`}>{meta.label}</span>;
}

export function RoleBadge({ role }: { role: UserRole }) {
  if (role === "teacher") {
    return <span className="text-[12px] text-[#525252]">{ROLE_LABELS[role]}</span>;
  }
  const cls = role === "super_admin" ? "ds-tag-blue" : "ds-tag-cyan";
  return <span className={`ds-tag ${cls}`}>{ROLE_LABELS[role]}</span>;
}

export function RequestStatusBadge({ status }: { status: string }) {
  const map = {
    fulfilled: { label: "Available", cls: "ds-tag-green" },
    in_progress: { label: "In progress", cls: "ds-tag-blue" },
    declined: { label: "Declined", cls: "ds-tag-red" },
    pending: { label: "Pending", cls: "ds-tag-magenta" },
  } as const;
  const cfg = map[status as keyof typeof map] ?? map.pending;
  if (status === "fulfilled") {
    return <span className="text-[14px] text-[#525252]">{cfg.label}</span>;
  }
  return <span className={`ds-tag ${cfg.cls}`}>{cfg.label}</span>;
}
