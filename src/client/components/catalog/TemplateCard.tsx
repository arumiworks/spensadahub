import { Heart, Maximize2 } from "lucide-react";
import { useState } from "react";
import { apiRequest } from "../../lib/api";
import { useRouter } from "../../lib/router";
import { Callout } from "../ui/ConsolePrimitives";
import { Modal } from "../ui/Modal";
import { TemplateStatusBadge } from "../ui/StatusBadge";

export interface TemplateCardItem {
  id: string;
  code: string;
  title: string;
  slug: string;
  categoryName: string;
  subcategoryName: string | null;
  formatName: string;
  themeName: string;
  themePrimaryHex: string;
  width: number;
  height: number;
  unit: string;
  orientation: string;
  ratio: string;
  canvaUrl: string;
  coverUrl: string;
  thumbUrl: string;
  status: string;
  isFeatured: boolean;
  isRecommended: boolean;
  useCount: number;
  isFavorited: boolean;
}

const SKIP_CANVA_MODAL_KEY = "spensada_skip_canva_reminder";

export function CanvaConfirmModal({
  open,
  onClose,
  templateId,
  templateTitle,
  canvaUrl,
}: {
  open: boolean;
  onClose: () => void;
  templateId: string;
  templateTitle: string;
  canvaUrl: string;
}) {
  const [dontAskAgain, setDontAskAgain] = useState(false);
  const [opening, setOpening] = useState(false);

  const handleConfirm = async () => {
    setOpening(true);
    try {
      if (dontAskAgain) {
        window.localStorage.setItem(SKIP_CANVA_MODAL_KEY, "1");
      }
      await apiRequest(`/api/templates/${templateId}/open-canva`, { method: "POST" });
    } catch {
      // Non-blocking usage metric
    } finally {
      setOpening(false);
      window.open(canvaUrl, "_blank", "noopener,noreferrer");
      onClose();
    }
  };

  return (
    <Modal open={open} onClose={onClose} title="Open in Canva" subtitle={templateTitle}>
      <div className="space-y-4">
        <Callout title="Make a copy first">
          Click Use template or Make a copy in Canva before editing so the school master design is
          not overwritten.
        </Callout>
        <label className="flex cursor-pointer items-center gap-3 text-[14px] text-[#161616]">
          <input
            type="checkbox"
            checked={dontAskAgain}
            onChange={(e) => setDontAskAgain(e.target.checked)}
            className="h-4 w-4 accent-[#0f62fe]"
          />
          Do not show this reminder again
        </label>
        <div className="flex flex-wrap justify-end gap-2 pt-2">
          <button type="button" onClick={onClose} className="ds-btn-secondary">
            Cancel
          </button>
          <button
            type="button"
            disabled={opening}
            onClick={handleConfirm}
            className="ds-btn-primary"
          >
            {opening ? "Opening Canva" : "Open in Canva"}
          </button>
        </div>
      </div>
    </Modal>
  );
}

export async function triggerOpenCanva(
  template: { id: string; title: string; canvaUrl: string },
  openModalCallback: () => void,
) {
  if (window.localStorage.getItem(SKIP_CANVA_MODAL_KEY) === "1") {
    try {
      await apiRequest(`/api/templates/${template.id}/open-canva`, { method: "POST" });
    } catch {
      // Ignore tracking failure
    }
    window.open(template.canvaUrl, "_blank", "noopener,noreferrer");
    return;
  }
  openModalCallback();
}

export function LightboxModal({
  open,
  onClose,
  imageUrl,
  title,
  caption,
}: {
  open: boolean;
  onClose: () => void;
  imageUrl: string;
  title: string;
  caption?: string;
}) {
  return (
    <Modal open={open} onClose={onClose} title={title} subtitle={caption} maxWidthClass="max-w-5xl">
      <div className="flex flex-col items-center justify-center bg-[#f4f4f4] p-4">
        <img src={imageUrl} alt={title} className="max-h-[72vh] w-auto max-w-full object-contain" />
      </div>
    </Modal>
  );
}

export function TemplateCard({
  item,
  viewMode = "framed",
  onToggleFavorite,
}: {
  item: TemplateCardItem;
  viewMode?: "framed" | "masonry" | "list";
  onToggleFavorite?: (id: string) => void;
}) {
  const { navigate } = useRouter();
  const [zoomOpen, setZoomOpen] = useState(false);

  if (viewMode === "list") {
    return (
      <div className="ds-card-hover flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
        <button
          type="button"
          onClick={() => navigate(`/templates/${item.slug}`)}
          className="flex h-24 w-full shrink-0 items-center justify-center overflow-hidden bg-[#f4f4f4] p-2 sm:w-40"
        >
          <img
            src={item.thumbUrl}
            alt={item.title}
            loading="lazy"
            className="max-h-full max-w-full object-contain"
          />
        </button>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="ds-code">{item.code}</span>
            <TemplateStatusBadge status={item.status} />
            {item.isRecommended ? <span className="ds-tag ds-tag-cyan">Featured</span> : null}
          </div>
          <button
            type="button"
            onClick={() => navigate(`/templates/${item.slug}`)}
            className="mt-1 block text-left text-[16px] text-[#161616] hover:underline"
          >
            {item.title}
          </button>
          <p className="mt-1 text-[14px] text-[#525252]">
            {item.categoryName}, {item.formatName}, {item.width} × {item.height} {item.unit}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {onToggleFavorite ? (
            <button
              type="button"
              onClick={() => onToggleFavorite(item.id)}
              className={`flex h-10 w-10 items-center justify-center ${
                item.isFavorited ? "bg-[#0f62fe] text-white" : "bg-[#e0e0e0] text-[#161616]"
              }`}
              aria-label="Save to favorites"
            >
              <Heart className={`h-4 w-4 ${item.isFavorited ? "fill-current" : ""}`} />
            </button>
          ) : null}
          <button
            type="button"
            onClick={() => navigate(`/templates/${item.slug}`)}
            className="ds-btn-secondary"
          >
            View details
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <article className="ds-card-hover flex flex-col overflow-hidden">
        <div
          className={`relative flex items-center justify-center overflow-hidden bg-[#f4f4f4] p-3 ${
            viewMode === "framed" ? "aspect-[4/3]" : ""
          }`}
        >
          <button
            type="button"
            onClick={() => navigate(`/templates/${item.slug}`)}
            className="flex h-full w-full items-center justify-center focus:outline-none"
          >
            <img
              src={item.thumbUrl}
              alt={item.title}
              loading="lazy"
              className={
                viewMode === "framed"
                  ? "max-h-full max-w-full object-contain"
                  : "h-auto w-full object-contain"
              }
            />
          </button>

          <div className="absolute top-2 left-2 flex flex-wrap gap-1">
            <TemplateStatusBadge status={item.status} />
          </div>

          <div className="absolute top-2 right-2 flex items-center gap-1">
            <button
              type="button"
              onClick={() => setZoomOpen(true)}
              className="flex h-8 w-8 items-center justify-center bg-white text-[#161616] hover:bg-[#e8e8e8]"
              title="Enlarge preview"
              aria-label="Enlarge preview"
            >
              <Maximize2 className="h-4 w-4" />
            </button>
            {onToggleFavorite ? (
              <button
                type="button"
                onClick={() => onToggleFavorite(item.id)}
                className={`flex h-8 w-8 items-center justify-center ${
                  item.isFavorited ? "bg-[#0f62fe] text-white" : "bg-white text-[#161616]"
                }`}
                title="Save to favorites"
                aria-label="Save to favorites"
              >
                <Heart className={`h-4 w-4 ${item.isFavorited ? "fill-current" : ""}`} />
              </button>
            ) : null}
          </div>
        </div>

        <div className="flex flex-1 flex-col p-4">
          <div className="flex items-center justify-between gap-2 text-[12px] text-[#525252]">
            <span className="ds-code">{item.code}</span>
            <span className="truncate">{item.formatName}</span>
          </div>

          <button
            type="button"
            onClick={() => navigate(`/templates/${item.slug}`)}
            className="mt-2 line-clamp-2 text-left text-[16px] leading-6 text-[#161616] hover:underline"
          >
            {item.title}
          </button>

          <p className="mt-1 truncate text-[14px] text-[#525252]">
            {item.categoryName}
            {item.subcategoryName ? `, ${item.subcategoryName}` : ""}
          </p>

          <p className="mt-3 text-[12px] text-[#6f6f6f]">
            {item.themeName}, {item.width} × {item.height} {item.unit}
          </p>
        </div>
      </article>

      <LightboxModal
        open={zoomOpen}
        onClose={() => setZoomOpen(false)}
        imageUrl={item.coverUrl}
        title={item.title}
        caption={`${item.formatName}, ${item.width} × ${item.height} ${item.unit}`}
      />
    </>
  );
}
