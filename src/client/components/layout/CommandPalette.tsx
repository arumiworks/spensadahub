import { useQuery } from "@tanstack/react-query";
import { Calendar, CheckSquare, Layers, LayoutTemplate, Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { apiRequest } from "../../lib/api";
import { useRouter } from "../../lib/router";

interface SearchHit {
  entityType: string;
  entityId: string;
  code: string;
  title: string;
  subtitle: string;
  href: string;
}

interface GlobalSearchResult {
  templates: SearchHit[];
  packs: SearchHit[];
  events: SearchHit[];
  tasks: SearchHit[];
}

export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { navigate } = useRouter();
  const [query, setQuery] = useState("");
  const [debounced, setDebounced] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setDebounced(query.trim()), 180);
    return () => window.clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    window.requestAnimationFrame(() => inputRef.current?.focus());
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const { data, isFetching } = useQuery({
    queryKey: ["global-search", debounced],
    queryFn: () => apiRequest<GlobalSearchResult>(`/api/search?q=${encodeURIComponent(debounced)}`),
    enabled: open && debounced.length > 0,
  });

  if (!open) return null;

  const goTo = (href: string) => {
    onClose();
    setQuery("");
    navigate(href);
  };

  const groups: Array<{
    key: keyof GlobalSearchResult;
    label: string;
    icon: typeof LayoutTemplate;
  }> = [
    { key: "templates", label: "Templates", icon: LayoutTemplate },
    { key: "packs", label: "Packs", icon: Layers },
    { key: "events", label: "Events", icon: Calendar },
    { key: "tasks", label: "Tasks", icon: CheckSquare },
  ];

  const hasAny =
    data &&
    (data.templates.length > 0 ||
      data.packs.length > 0 ||
      data.events.length > 0 ||
      data.tasks.length > 0);

  return (
    <div className="no-print fixed inset-0 z-50 flex items-start justify-center bg-[rgb(22_22_22_/_0.5)] p-4 pt-16">
      <div className="fixed inset-0" onClick={onClose} />
      <div className="relative z-10 w-full max-w-2xl overflow-hidden bg-white">
        <div className="flex items-center gap-3 px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-[#525252]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && query.trim()) {
                goTo(`/templates?q=${encodeURIComponent(query.trim())}`);
              }
            }}
            placeholder="Search templates, events, and tasks"
            className="w-full bg-transparent text-[14px] text-[#161616] placeholder:text-[#a8a8a8] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center text-[#161616] hover:bg-[#e8e8e8]"
            aria-label="Close search"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto">
          {!debounced ? (
            <div className="space-y-3 px-4 py-4 text-[14px] text-[#525252]">
              <p>Try a search</p>
              <div className="flex flex-wrap gap-2">
                {[
                  "MPLS",
                  "Teacher's Day",
                  "Banner",
                  "Pilketos",
                  "Certificate",
                  "Class Meeting",
                  "Instagram",
                ].map((kw) => (
                  <button
                    key={kw}
                    type="button"
                    onClick={() => setQuery(kw)}
                    className="bg-[#e0e0e0] px-3 py-1 text-[12px] text-[#161616] hover:bg-[#c6c6c6]"
                  >
                    {kw}
                  </button>
                ))}
              </div>
            </div>
          ) : isFetching && !data ? (
            <div className="px-4 py-6 text-[14px] text-[#525252]">Searching</div>
          ) : !hasAny ? (
            <div className="px-4 py-6">
              <p className="text-[14px] text-[#161616]">No results for "{debounced}".</p>
              <button
                type="button"
                onClick={() => goTo(`/guide?requestTitle=${encodeURIComponent(debounced)}#request`)}
                className="ds-btn-primary mt-4"
              >
                Request this template
              </button>
            </div>
          ) : (
            <div className="space-y-4 py-2">
              {groups.map((grp) => {
                const list = data?.[grp.key] ?? [];
                if (list.length === 0) return null;
                const Icon = grp.icon;
                return (
                  <div key={grp.key}>
                    <p className="px-4 pb-1 text-[12px] tracking-[0.32px] text-[#525252]">
                      {grp.label}
                    </p>
                    <div>
                      {list.map((hit) => (
                        <button
                          key={`${hit.entityType}-${hit.entityId}`}
                          type="button"
                          onClick={() => goTo(hit.href)}
                          className="flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-[#e8e8e8]"
                        >
                          <Icon className="h-4 w-4 shrink-0 text-[#161616]" />
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2">
                              <span className="ds-code">{hit.code}</span>
                              <span className="truncate text-[14px] text-[#161616]">
                                {hit.title}
                              </span>
                            </div>
                            <p className="truncate text-[12px] text-[#525252]">{hit.subtitle}</p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
