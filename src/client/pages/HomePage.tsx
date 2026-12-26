import { useMutation, useQuery } from "@tanstack/react-query";
import { Search } from "lucide-react";
import { useState } from "react";
import { formatWibRange } from "../../shared/lib/wib";
import { TemplateCard, type TemplateCardItem } from "../components/catalog/TemplateCard";
import { PageHeader, SectionHeader } from "../components/ui/ConsolePrimitives";
import { useToast } from "../components/ui/ToastProvider";
import { apiRequest, queryClient } from "../lib/api";
import { useAppSession } from "../lib/auth-context";
import { useRouter } from "../lib/router";

interface HomePayload {
  quickFormats: Array<{
    id: string;
    name: string;
    slug: string;
    icon: string;
    defaultWidth: number;
    defaultHeight: number;
    defaultUnit: string;
  }>;
  upcomingEvents: Array<{
    id: string;
    code: string;
    title: string;
    slug: string;
    startDate: string;
    endDate: string;
    categoryName: string;
    totalTasks: number;
    doneTasks: number;
    progressPct: number;
  }>;
  featuredTemplates: TemplateCardItem[];
  popularTemplates: TemplateCardItem[];
  recentTemplates: TemplateCardItem[];
  categories: Array<{
    id: string;
    codeNum: string;
    name: string;
    slug: string;
    description: string;
    templateCount: number;
  }>;
  themes: Array<{
    id: string;
    name: string;
    slug: string;
    primaryHex: string;
    secondaryHex: string;
    accentHex: string;
    bgSoftHex: string;
    usageHint: string;
  }>;
  myActiveTaskCount: number;
}

export function HomePage() {
  const { brand, user } = useAppSession();
  const { navigate } = useRouter();
  const { toast } = useToast();
  const [searchText, setSearchText] = useState("");

  const { data, isLoading } = useQuery({
    queryKey: ["home-overview"],
    queryFn: () => apiRequest<HomePayload>("/api/templates/home"),
  });

  const favMutation = useMutation({
    mutationFn: (id: string) =>
      apiRequest<{ isFavorited: boolean }>(`/api/templates/${id}/favorite`, { method: "POST" }),
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: ["home-overview"] });
      queryClient.invalidateQueries({ queryKey: ["templates-catalog"] });
      toast("info", res.isFavorited ? "Saved to favorites" : "Removed from favorites");
    },
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchText.trim();
    navigate(q ? `/templates?q=${encodeURIComponent(q)}` : "/templates");
  };

  return (
    <div className="space-y-10">
      <PageHeader
        title="Overview"
        description={`${brand?.schoolName ?? "SMP Negeri 1 Dawe Kudus"} template catalog and publication calendar.`}
        actions={
          <button type="button" onClick={() => navigate("/templates")} className="ds-btn-primary">
            Browse templates
          </button>
        }
      />

      <section className="bg-white p-4">
        <form onSubmit={handleSearch} className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#525252]" />
            <input
              type="search"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Search templates or events"
              className="ds-input pl-10"
              aria-label="Search templates or events"
            />
          </div>
          <button type="submit" className="ds-btn-secondary shrink-0">
            Search
          </button>
        </form>

        {data && data.myActiveTaskCount > 0 ? (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 bg-[#edf5ff] px-4 py-3">
            <p className="text-[14px] text-[#161616]">
              {user?.name}, you have {data.myActiveTaskCount} active{" "}
              {data.myActiveTaskCount === 1 ? "task" : "tasks"}.
            </p>
            <button
              type="button"
              onClick={() => navigate("/my-tasks")}
              className="ds-btn-ghost min-h-8 px-0"
            >
              Open my tasks
            </button>
          </div>
        ) : null}
      </section>

      {data?.quickFormats.length ? (
        <section className="space-y-4">
          <SectionHeader title="Formats" />
          <div className="grid grid-cols-2 gap-px bg-[#e0e0e0] sm:grid-cols-5">
            {data.quickFormats.map((fmt) => (
              <button
                key={fmt.id}
                type="button"
                onClick={() => navigate(`/templates?format=${encodeURIComponent(fmt.slug)}`)}
                className="bg-white p-4 text-left hover:bg-[#e8e8e8]"
              >
                <p className="text-[14px] text-[#161616]">{fmt.name}</p>
                <p className="mt-1 text-[12px] text-[#525252]">
                  {fmt.defaultWidth} × {fmt.defaultHeight} {fmt.defaultUnit}
                </p>
              </button>
            ))}
          </div>
        </section>
      ) : null}

      <section className="space-y-4">
        <SectionHeader
          title="Upcoming events"
          action={
            <button
              type="button"
              onClick={() => navigate("/calendar")}
              className="text-[14px] text-[#0f62fe] hover:underline"
            >
              Open calendar
            </button>
          }
        />

        {isLoading ? (
          <div className="ds-skeleton h-44" />
        ) : !data?.upcomingEvents.length ? (
          <div className="bg-white p-6 text-[14px] text-[#525252]">No upcoming events.</div>
        ) : (
          <div className="overflow-x-auto bg-white">
            <table className="ds-table">
              <thead>
                <tr>
                  <th>Event</th>
                  <th>Category</th>
                  <th>Schedule</th>
                  <th className="w-48">Design progress</th>
                </tr>
              </thead>
              <tbody>
                {data.upcomingEvents.map((ev) => (
                  <tr
                    key={ev.id}
                    onClick={() => navigate(`/events/${ev.slug}`)}
                    className="cursor-pointer"
                  >
                    <td>
                      <p className="font-semibold text-[#161616]">{ev.title}</p>
                      <p className="ds-code mt-1">{ev.code}</p>
                    </td>
                    <td className="text-[#525252]">{ev.categoryName}</td>
                    <td className="whitespace-nowrap text-[#525252]">
                      {formatWibRange(ev.startDate, ev.endDate)}
                    </td>
                    <td>
                      <div className="flex items-center justify-between text-[12px] text-[#525252]">
                        <span>
                          {ev.doneTasks} of {ev.totalTasks} done
                        </span>
                        <span>{ev.progressPct}%</span>
                      </div>
                      <div className="ds-progress-track mt-1">
                        <div className="ds-progress-fill" style={{ width: `${ev.progressPct}%` }} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {data?.featuredTemplates.length ? (
        <section className="space-y-4">
          <SectionHeader
            title="Featured templates"
            action={
              <button
                type="button"
                onClick={() => navigate("/templates?sort=featured")}
                className="text-[14px] text-[#0f62fe] hover:underline"
              >
                View all
              </button>
            }
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {data.featuredTemplates.map((item) => (
              <TemplateCard
                key={item.id}
                item={item}
                onToggleFavorite={(id) => favMutation.mutate(id)}
              />
            ))}
          </div>
        </section>
      ) : null}

      {data?.popularTemplates.length ? (
        <section className="space-y-4">
          <SectionHeader
            title="Most used"
            action={
              <button
                type="button"
                onClick={() => navigate("/templates?sort=popular")}
                className="text-[14px] text-[#0f62fe] hover:underline"
              >
                Sort by popularity
              </button>
            }
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {data.popularTemplates.slice(0, 4).map((item) => (
              <TemplateCard
                key={item.id}
                item={item}
                onToggleFavorite={(id) => favMutation.mutate(id)}
              />
            ))}
          </div>
        </section>
      ) : null}

      {data?.categories.length ? (
        <section className="space-y-4">
          <SectionHeader title="Categories" />
          <div className="grid gap-px bg-[#e0e0e0] sm:grid-cols-2 lg:grid-cols-3">
            {data.categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => navigate(`/templates?category=${encodeURIComponent(cat.slug)}`)}
                className="flex items-center justify-between bg-white p-4 text-left hover:bg-[#e8e8e8]"
              >
                <span className="text-[14px] text-[#161616]">{cat.name}</span>
                <span className="text-[12px] text-[#525252]">{cat.templateCount}</span>
              </button>
            ))}
          </div>
        </section>
      ) : null}

      {data?.recentTemplates.length ? (
        <section className="space-y-4">
          <SectionHeader title="Recently added" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {data.recentTemplates.slice(0, 4).map((item) => (
              <TemplateCard
                key={item.id}
                item={item}
                onToggleFavorite={(id) => favMutation.mutate(id)}
              />
            ))}
          </div>
        </section>
      ) : null}

      <footer className="flex flex-col gap-3 bg-white px-4 py-4 text-[14px] text-[#525252] sm:flex-row sm:items-center sm:justify-between">
        <p>{brand?.schoolName ?? "SMP Negeri 1 Dawe Kudus"}</p>
        <div className="flex flex-wrap gap-4">
          <a
            href={brand?.instagramUrl || "https://www.instagram.com/smp1dawe/"}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#0f62fe] hover:underline"
          >
            Instagram
          </a>
          {brand?.websiteUrl ? (
            <a
              href={brand.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0f62fe] hover:underline"
            >
              School website
            </a>
          ) : null}
          <button
            type="button"
            onClick={() => navigate("/brand-kit")}
            className="text-[#0f62fe] hover:underline"
          >
            Brand kit
          </button>
          <button
            type="button"
            onClick={() => navigate("/guide")}
            className="text-[#0f62fe] hover:underline"
          >
            Request a template
          </button>
        </div>
      </footer>
    </div>
  );
}
