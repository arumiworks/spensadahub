import { useMutation, useQuery } from "@tanstack/react-query";
import {
  Check,
  Copy,
  ExternalLink,
  Heart,
  History,
  Layers,
  Maximize2,
  Printer,
  Ruler,
  Tag,
} from "lucide-react";
import { useState } from "react";
import { formatWibDate } from "../../shared/lib/wib";
import {
  CanvaConfirmModal,
  LightboxModal,
  TemplateCard,
  type TemplateCardItem,
  triggerOpenCanva,
} from "../components/catalog/TemplateCard";
import { BackButton, Breadcrumb } from "../components/layout/AppShell";
import { Callout, SectionHeader } from "../components/ui/ConsolePrimitives";
import { TemplateStatusBadge } from "../components/ui/StatusBadge";
import { useToast } from "../components/ui/ToastProvider";
import { apiRequest, queryClient } from "../lib/api";
import { useAppSession } from "../lib/auth-context";
import { useRouter } from "../lib/router";

interface TemplateDetailPayload {
  template: TemplateCardItem & {
    mediaLabel: string;
    description: string;
    tags: string[];
    printSpecs: string;
    captionTemplate: string;
    currentVersion: number;
    createdAt: string;
    updatedAt: string;
  };
  gallery: Array<{
    id: string;
    assetId: string | null;
    url: string;
    thumbUrl: string;
    caption: string;
  }>;
  versions: Array<{
    id: string;
    versionNumber: number;
    versionLabel: string;
    canvaUrl: string;
    changelog: string;
    createdAt: string;
  }>;
  packs: Array<{
    packId: string;
    packCode: string;
    packTitle: string;
    packSlug: string;
  }>;
  related: TemplateCardItem[];
}

export function TemplateDetailPage({ idOrSlug }: { idOrSlug: string }) {
  const { brand } = useAppSession();
  const { navigate } = useRouter();
  const { toast } = useToast();
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [canvaModalOpen, setCanvaModalOpen] = useState(false);
  const [copiedCaption, setCopiedCaption] = useState(false);
  const [activeTab, setActiveTab] = useState<"specs" | "versions">("specs");

  const { data, isLoading, error } = useQuery({
    queryKey: ["template-detail", idOrSlug],
    queryFn: () =>
      apiRequest<TemplateDetailPayload>(`/api/templates/${encodeURIComponent(idOrSlug)}`),
  });

  const favMutation = useMutation({
    mutationFn: (id: string) =>
      apiRequest<{ isFavorited: boolean }>(`/api/templates/${id}/favorite`, { method: "POST" }),
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: ["template-detail", idOrSlug] });
      queryClient.invalidateQueries({ queryKey: ["templates-catalog"] });
      toast("info", res.isFavorited ? "Saved to My Favorites" : "Removed from Favorites");
    },
  });

  if (isLoading) {
    return <div className="h-96 animate-pulse border border-[#E0E0E0] bg-[#E8E8E8]" />;
  }

  if (error || !data) {
    return (
      <div className="ds-panel p-8 text-center">
        <p className="font-semibold text-[#161616]">Template not found.</p>
        <div className="mt-4">
          <BackButton to="/templates" label="Back to Catalog" />
        </div>
      </div>
    );
  }

  const { template, gallery, versions, packs, related } = data;
  const activeSlide = gallery[activeSlideIdx] ?? gallery[0];

  const handleCopyCaption = async () => {
    if (!template.captionTemplate) return;
    await navigator.clipboard.writeText(template.captionTemplate);
    setCopiedCaption(true);
    toast("success", "Official caption template copied.");
    window.setTimeout(() => setCopiedCaption(false), 2000);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E0E0E0] pb-3.5">
        <Breadcrumb
          items={[
            { label: "Overview", to: "/" },
            { label: "Template Catalog", to: "/templates" },
            { label: template.code },
          ]}
        />
        <BackButton to="/templates" label="All Templates" />
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Large Uncropped Multi-Slide Preview */}
        <div className="space-y-3 lg:col-span-7">
          <div className="ds-panel relative flex min-h-[320px] items-center justify-center overflow-hidden bg-[#F4F4F4] p-4 sm:min-h-[440px] sm:p-6">
            {activeSlide ? (
              <img
                src={activeSlide.url}
                alt={activeSlide.caption}
                className="max-h-[540px] w-auto max-w-full border border-[#C6C6C6] object-contain shadow-sm"
              />
            ) : null}

            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="ds-btn-secondary absolute right-3.5 bottom-3.5 min-h-[34px] px-3 text-[12px]"
            >
              <Maximize2 className="h-3.5 w-3.5" /> Enlarge (Lightbox)
            </button>
          </div>

          {/* Multi-Slide Thumbnails */}
          {gallery.length > 1 ? (
            <div className="flex gap-2 overflow-x-auto pb-1">
              {gallery.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveSlideIdx(idx)}
                  className={`flex h-20 w-24 shrink-0 items-center justify-center overflow-hidden border bg-[#F4F4F4] p-1 transition ${
                    idx === activeSlideIdx
                      ? "border-[#161616] ring-1 ring-[#161616]"
                      : "border-[#C6C6C6] opacity-75 hover:opacity-100"
                  }`}
                >
                  <img
                    src={slide.thumbUrl}
                    alt={slide.caption}
                    className="max-h-full max-w-full object-contain"
                  />
                </button>
              ))}
            </div>
          ) : null}
        </div>

        {/* Right: Specifications + Edit in Canva */}
        <div className="space-y-5 lg:col-span-5">
          <div className="ds-panel p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="ds-code">{template.code}</span>
                <TemplateStatusBadge status={template.status} />
                <span className="ds-code">v{template.currentVersion}</span>
              </div>

              <button
                type="button"
                onClick={() => favMutation.mutate(template.id)}
                className={`inline-flex h-9 items-center gap-1.5 border px-3 text-[12px] font-semibold transition-colors ${
                  template.isFavorited
                    ? "border-[#161616] bg-[#161616] text-white"
                    : "border-[#C6C6C6] bg-white text-[#161616] hover:border-[#161616]"
                }`}
              >
                <Heart className={`h-3.5 w-3.5 ${template.isFavorited ? "fill-current" : ""}`} />
                {template.isFavorited ? "Saved" : "Save"}
              </button>
            </div>

            <h1 className="mt-3 text-[20px] leading-snug font-semibold tracking-tight text-[#161616]">
              {template.title}
            </h1>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#525252]">
              {template.description}
            </p>

            {/* Primary CTA: EDIT IN CANVA */}
            <div className="mt-5 space-y-2.5">
              <button
                type="button"
                onClick={() => triggerOpenCanva(template, () => setCanvaModalOpen(true))}
                className="ds-btn-primary min-h-[42px] w-full text-[13.5px]"
              >
                <ExternalLink className="h-4 w-4" />
                Edit in Canva
              </button>

              <Callout>
                <strong className="text-[#161616]">The template will open in Canva.</strong> Make a
                copy first so the official school master design is never overwritten.
              </Callout>
            </div>

            {/* Tabs */}
            <div className="ds-tabs mt-5">
              <button
                type="button"
                onClick={() => setActiveTab("specs")}
                className={activeTab === "specs" ? "ds-tab ds-tab-active" : "ds-tab"}
              >
                Design Specifications
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("versions")}
                className={`inline-flex items-center gap-1.5 ${
                  activeTab === "versions" ? "ds-tab ds-tab-active" : "ds-tab"
                }`}
              >
                <History className="h-3.5 w-3.5" /> Version History ({versions.length})
              </button>
            </div>

            {activeTab === "specs" ? (
              <div className="mt-4 space-y-4">
                <dl className="grid grid-cols-2 gap-2.5 text-[13px]">
                  <div className="border border-[#E0E0E0] bg-[#F4F4F4] p-3">
                    <dt className="font-mono text-[10.5px] font-medium text-[#525252]">Category</dt>
                    <dd className="mt-1 font-semibold text-[#161616]">
                      {template.categoryName}
                      {template.subcategoryName ? ` / ${template.subcategoryName}` : ""}
                    </dd>
                  </div>
                  <div className="border border-[#E0E0E0] bg-[#F4F4F4] p-3">
                    <dt className="font-mono text-[10.5px] font-medium text-[#525252]">
                      Format &amp; Media
                    </dt>
                    <dd className="mt-1 font-semibold text-[#161616]">
                      {template.formatName} ({template.mediaLabel})
                    </dd>
                  </div>
                  <div className="border border-[#E0E0E0] bg-[#F4F4F4] p-3">
                    <dt className="font-mono text-[10.5px] font-medium text-[#525252]">
                      Dimensions &amp; Ratio
                    </dt>
                    <dd className="mt-1 inline-flex items-center gap-1 font-mono text-[12.5px] font-semibold text-[#161616]">
                      <Ruler className="h-3.5 w-3.5 text-[#525252]" />
                      {template.width}×{template.height} {template.unit} ({template.ratio})
                    </dd>
                  </div>
                  <div className="border border-[#E0E0E0] bg-[#F4F4F4] p-3">
                    <dt className="font-mono text-[10.5px] font-medium text-[#525252]">
                      Orientation &amp; Theme
                    </dt>
                    <dd className="mt-1 font-semibold text-[#161616] capitalize">
                      {template.orientation}, {template.themeName}
                    </dd>
                  </div>
                </dl>

                {template.printSpecs ? (
                  <div className="border border-[#E0E0E0] bg-[#F4F4F4] p-3.5">
                    <p className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#161616]">
                      <Printer className="h-3.5 w-3.5" /> Print / Export Specifications
                    </p>
                    <p className="mt-1 text-[13px] text-[#525252]">{template.printSpecs}</p>
                  </div>
                ) : null}

                {template.captionTemplate ? (
                  <div className="border border-[#E0E0E0] bg-[#F4F4F4] p-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-mono text-[11px] font-semibold text-[#161616]">
                        Official Caption &amp; Hashtag Template
                      </p>
                      <div className="flex items-center gap-1.5">
                        <a
                          href={brand?.instagramUrl || "https://www.instagram.com/smp1dawe/"}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ds-btn-secondary min-h-[28px] px-2.5 font-mono text-[11px]"
                        >
                          {brand?.instagramHandle || "@smp1dawe"} ↗
                        </a>
                        <button
                          type="button"
                          onClick={handleCopyCaption}
                          className="ds-btn-secondary min-h-[28px] px-2.5 text-[11.5px]"
                        >
                          {copiedCaption ? (
                            <>
                              <Check className="h-3 w-3" /> Copied
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" /> Copy Caption
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                    <p className="mt-2 text-[13px] whitespace-pre-wrap text-[#525252]">
                      {template.captionTemplate}
                    </p>
                  </div>
                ) : null}

                {template.tags.length > 0 ? (
                  <div className="flex flex-wrap items-center gap-1.5">
                    <Tag className="h-3.5 w-3.5 text-[#525252]" />
                    {template.tags.map((tag) => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => navigate(`/templates?tag=${encodeURIComponent(tag)}`)}
                        className="border border-[#E0E0E0] bg-[#F4F4F4] px-2 py-0.5 font-mono text-[11.5px] font-medium text-[#525252] hover:border-[#161616] hover:text-[#161616]"
                      >
                        #{tag}
                      </button>
                    ))}
                  </div>
                ) : null}

                {packs.length > 0 ? (
                  <div className="border border-[#E0E0E0] bg-[#F4F4F4] p-3.5">
                    <p className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#161616]">
                      <Layers className="h-3.5 w-3.5" /> Included in Template Packs:
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {packs.map((p) => (
                        <button
                          key={p.packId}
                          type="button"
                          onClick={() => navigate(`/packs/${p.packSlug}`)}
                          className="ds-btn-secondary min-h-[30px] px-2.5 text-[12px]"
                        >
                          {p.packCode} — {p.packTitle}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>
            ) : (
              <div className="mt-4 space-y-2.5">
                {versions.map((v) => (
                  <div
                    key={v.id}
                    className="flex items-start justify-between gap-3 border border-[#E0E0E0] bg-[#F4F4F4] p-3"
                  >
                    <div>
                      <p className="text-[13.5px] font-semibold text-[#161616]">
                        {v.versionLabel} <span className="ds-code ml-1">v{v.versionNumber}</span>
                      </p>
                      <p className="mt-0.5 text-[12.5px] text-[#525252]">{v.changelog}</p>
                      <p className="mt-1 font-mono text-[11px] text-[#525252]">
                        {formatWibDate(v.createdAt, "datetime")}
                      </p>
                    </div>
                    <a
                      href={v.canvaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ds-btn-secondary min-h-[30px] shrink-0 px-2.5 text-[12px]"
                    >
                      Open Link
                    </a>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Related Templates */}
      {related.length > 0 ? (
        <section className="space-y-3">
          <SectionHeader title="Other Related Templates" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <TemplateCard
                key={item.id}
                item={item}
                onToggleFavorite={(id) => favMutation.mutate(id)}
              />
            ))}
          </div>
        </section>
      ) : null}

      {activeSlide ? (
        <LightboxModal
          open={lightboxOpen}
          onClose={() => setLightboxOpen(false)}
          imageUrl={activeSlide.url}
          title={`${template.code} — ${template.title}`}
          caption={activeSlide.caption}
        />
      ) : null}

      <CanvaConfirmModal
        open={canvaModalOpen}
        onClose={() => setCanvaModalOpen(false)}
        templateId={template.id}
        templateTitle={template.title}
        canvaUrl={template.canvaUrl}
      />
    </div>
  );
}
