import type { ReactNode } from "react";

export function PageHeader({
  title,
  description,
  actions,
}: {
  title: string;
  description?: string;
  actions?: ReactNode;
}) {
  return (
    <div className="no-print flex flex-col justify-between gap-4 pb-2 sm:flex-row sm:items-end">
      <div className="min-w-0">
        <h1 className="text-[28px] leading-9 font-normal text-[#161616]">{title}</h1>
        {description ? (
          <p className="mt-2 text-[14px] leading-5 tracking-[0.16px] text-[#525252]">
            {description}
          </p>
        ) : null}
      </div>
      {actions ? <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div> : null}
    </div>
  );
}

export interface MetricItem {
  label: string;
  value: string | number;
  sublabel?: string;
  badge?: string;
  onClick?: () => void;
}

export function MetricStrip({ items, columns = 4 }: { items: MetricItem[]; columns?: 2 | 3 | 4 }) {
  const colClass =
    columns === 2
      ? "sm:grid-cols-2"
      : columns === 3
        ? "sm:grid-cols-3"
        : "sm:grid-cols-2 lg:grid-cols-4";

  return (
    <div className={`grid gap-px bg-[#e0e0e0] ${colClass}`}>
      {items.map((item) => {
        const inner = (
          <>
            <span className="text-[12px] tracking-[0.32px] text-[#525252]">{item.label}</span>
            <p className="mt-2 text-[28px] leading-9 font-normal text-[#161616] tabular-nums">
              {item.value}
            </p>
            {item.badge ? <span className="ds-tag ds-tag-red mt-2">{item.badge}</span> : null}
          </>
        );

        if (item.onClick) {
          return (
            <button
              key={item.label}
              type="button"
              onClick={item.onClick}
              className="bg-white p-4 text-left transition-colors hover:bg-[#e8e8e8]"
            >
              {inner}
            </button>
          );
        }

        return (
          <div key={item.label} className="bg-white p-4">
            {inner}
          </div>
        );
      })}
    </div>
  );
}

export function SectionHeader({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-2">
      <div>
        <h2 className="text-[20px] leading-7 font-normal text-[#161616]">{title}</h2>
        {description ? (
          <p className="mt-1 text-[14px] leading-5 text-[#525252]">{description}</p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

export function Callout({
  title,
  children,
  emphasis = "default",
}: {
  title?: string;
  children: ReactNode;
  emphasis?: "default" | "inverted";
}) {
  if (emphasis === "inverted") {
    return (
      <div className="bg-[#161616] px-4 py-3 text-[14px] text-white">
        {title ? <p className="font-semibold text-white">{title}</p> : null}
        <div className={title ? "mt-1 text-[#c6c6c6]" : "text-[#c6c6c6]"}>{children}</div>
      </div>
    );
  }

  return (
    <div className="ds-inline-info">
      {title ? <p className="font-semibold text-[#161616]">{title}</p> : null}
      <div className={title ? "mt-1 text-[#525252]" : "text-[#525252]"}>{children}</div>
    </div>
  );
}
