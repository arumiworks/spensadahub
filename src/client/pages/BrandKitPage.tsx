import { useQuery } from "@tanstack/react-query";
import { Check, CheckCircle2, Copy, Download, Palette, Type } from "lucide-react";
import { useState } from "react";
import type { SchoolPublicBrand } from "../../shared/types/api";
import { PageHeader, SectionHeader } from "../components/ui/ConsolePrimitives";
import { useToast } from "../components/ui/ToastProvider";
import { apiRequest } from "../lib/api";

interface BrandPayload {
  brand: SchoolPublicBrand;
  assets: Array<{
    id: string;
    category: string;
    title: string;
    description: string;
    previewUrl: string | null;
    downloadUrl: string | null;
    downloadable: boolean;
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
}

export function BrandKitPage() {
  const { toast } = useToast();
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const { data, isLoading } = useQuery({
    queryKey: ["brand-kit"],
    queryFn: () => apiRequest<BrandPayload>("/api/brand"),
  });

  const copyHex = async (hex: string) => {
    await navigator.clipboard.writeText(hex);
    setCopiedHex(hex);
    toast("success", `Copied value ${hex}.`);
    window.setTimeout(() => setCopiedHex(null), 1600);
  };

  if (isLoading || !data) {
    return <div className="h-96 animate-pulse border border-[#E0E0E0] bg-[#E8E8E8]" />;
  }

  const { brand, assets, themes } = data;

  return (
    <div className="space-y-8">
      <PageHeader
        title={`Visual Identity & Brand Kit — ${brand.schoolName}`}
        description="Use the official logo, color token specifications, typography, and graphic assets below so all school publications stay consistent and on-standard."
      />

      {/* Official Publication Channels */}
      <section className="space-y-3">
        <SectionHeader
          title="Official Publication Channels & Social Media"
          description="Copy the official handle or hashtags below whenever publishing school designs."
        />
        <div className="grid gap-3 md:grid-cols-3">
          <div className="ds-panel flex flex-col justify-between p-4">
            <div>
              <p className="text-[12px] tracking-[0.32px] text-[#525252]">Official Instagram</p>
              <p className="mt-1 font-mono text-[16px] font-semibold text-[#161616]">
                {brand.instagramHandle || "@smp1dawe"}
              </p>
              <p className="mt-0.5 truncate text-[12px] text-[#525252]">
                {brand.instagramUrl || "https://www.instagram.com/smp1dawe/"}
              </p>
            </div>
            <div className="mt-3 flex gap-2">
              <button
                type="button"
                onClick={() => copyHex(brand.instagramHandle || "@smp1dawe")}
                className="ds-btn-secondary min-h-[32px] flex-1 px-2.5 text-[12px]"
              >
                {copiedHex === (brand.instagramHandle || "@smp1dawe") ? (
                  <Check className="h-3.5 w-3.5" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                Copy Handle
              </button>
              <a
                href={brand.instagramUrl || "https://www.instagram.com/smp1dawe/"}
                target="_blank"
                rel="noopener noreferrer"
                className="ds-btn-primary min-h-[32px] flex-1 px-2.5 text-[12px]"
              >
                Open Instagram ↗
              </a>
            </div>
          </div>

          <div className="ds-panel flex flex-col justify-between p-4">
            <div>
              <p className="text-[12px] tracking-[0.32px] text-[#525252]">
                Official School Website
              </p>
              <p className="mt-1 truncate font-mono text-[14px] font-semibold text-[#161616]">
                {brand.websiteUrl || "https://smp1dawekudus.sch.id"}
              </p>
              <p className="mt-0.5 text-[12px] text-[#525252]">{brand.schoolName}</p>
            </div>
            <div className="mt-3 flex gap-2">
              <a
                href={brand.websiteUrl || "https://smp1dawekudus.sch.id"}
                target="_blank"
                rel="noopener noreferrer"
                className="ds-btn-secondary min-h-[32px] w-full px-2.5 text-[12px]"
              >
                Open Website ↗
              </a>
            </div>
          </div>

          <div className="ds-panel flex flex-col justify-between p-4">
            <div>
              <p className="text-[12px] tracking-[0.32px] text-[#525252]">
                Mandatory Publication Hashtags
              </p>
              <p className="mt-1 font-mono text-[12.5px] leading-relaxed font-semibold text-[#161616]">
                {brand.officialHashtags}
              </p>
            </div>
            <div className="mt-3 flex gap-2">
              <button
                type="button"
                onClick={() => copyHex(brand.officialHashtags)}
                className="ds-btn-secondary min-h-[32px] w-full px-2.5 text-[12px]"
              >
                {copiedHex === brand.officialHashtags ? (
                  <Check className="h-3.5 w-3.5" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                Copy All Hashtags
              </button>
            </div>
          </div>
        </div>
      </section>

      {assets.length > 0 ? (
        <section className="space-y-3">
          <SectionHeader
            title="Official Logos & Graphic Elements"
            description="All assets in this section are automatically sanitized and approved for download."
          />
          <div className="grid gap-4 md:grid-cols-3">
            {assets.map((asset) => (
              <div key={asset.id} className="ds-panel flex flex-col justify-between p-4">
                <div>
                  <div className="flex h-36 items-center justify-center border border-[#E0E0E0] bg-[#F4F4F4] p-4">
                    {asset.previewUrl ? (
                      <img
                        src={asset.previewUrl}
                        alt={asset.title}
                        className="max-h-full max-w-full object-contain"
                      />
                    ) : null}
                  </div>
                  <p className="mt-3 text-[12px] tracking-[0.32px] text-[#525252]">
                    {asset.category}
                  </p>
                  <h3 className="mt-0.5 text-[14.5px] font-semibold text-[#161616]">
                    {asset.title}
                  </h3>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-[#525252]">
                    {asset.description}
                  </p>
                </div>
                {asset.downloadUrl ? (
                  <a href={asset.downloadUrl} className="ds-btn-primary mt-4 w-full text-[12.5px]">
                    <Download className="h-3.5 w-3.5" /> Download Official Asset
                  </a>
                ) : null}
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {/* Monochrome Spec Table for Color Codes (No Colored Swatches) */}
      <section className="space-y-3">
        <SectionHeader
          title="Publication Color Token Specifications (HEX Registry)"
          description="Click any HEX code to copy it to your clipboard and paste it directly into Canva."
        />

        <div className="grid gap-3 sm:grid-cols-3">
          {[
            {
              label: "Primary Identity Token",
              role: "Primary School Identity",
              hex: brand.primaryColorHex,
            },
            {
              label: "Secondary Token",
              role: "Subheadings & Supporting Accents",
              hex: brand.secondaryColorHex,
            },
            {
              label: "Accent Token",
              role: "Highlight & Award Markers",
              hex: brand.accentColorHex,
            },
          ].map((c) => (
            <button
              key={c.label}
              type="button"
              onClick={() => copyHex(c.hex)}
              className="ds-card-hover flex items-center justify-between gap-3 p-4 text-left"
            >
              <div className="min-w-0">
                <p className="text-[12px] tracking-[0.32px] text-[#525252]">{c.label}</p>
                <p className="mt-0.5 text-[13px] font-medium text-[#161616]">{c.role}</p>
                <p className="mt-1.5 font-mono text-[16px] font-semibold text-[#161616]">{c.hex}</p>
              </div>
              <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-[#E0E0E0] bg-[#F4F4F4] text-[#161616]">
                {copiedHex === c.hex ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
              </span>
            </button>
          ))}
        </div>

        {themes.length > 0 ? (
          <div className="ds-panel overflow-hidden">
            <div className="flex items-center gap-2 border-b border-[#E0E0E0] bg-[#F4F4F4] px-4 py-2.5">
              <Palette className="h-3.5 w-3.5 text-[#161616]" />
              <span className="text-[12px] text-[#525252]">
                Canva content themes (click HEX to copy)
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="ds-table">
                <thead>
                  <tr>
                    <th>Theme Name</th>
                    <th>Usage</th>
                    <th>Primary</th>
                    <th>Secondary</th>
                    <th>Accent</th>
                  </tr>
                </thead>
                <tbody>
                  {themes.map((th) => (
                    <tr key={th.id}>
                      <td className="font-semibold text-[#161616]">{th.name}</td>
                      <td className="text-[12.5px] text-[#525252]">{th.usageHint}</td>
                      {[th.primaryHex, th.secondaryHex, th.accentHex].map((hex) => (
                        <td key={`${th.id}-${hex}`}>
                          <button
                            type="button"
                            onClick={() => copyHex(hex)}
                            className="ds-code inline-flex items-center gap-1.5 transition-colors hover:border-[#161616] hover:bg-white"
                            title={`Copy ${hex}`}
                          >
                            <span>{hex}</span>
                            {copiedHex === hex ? (
                              <Check className="h-3 w-3" />
                            ) : (
                              <Copy className="h-3 w-3 text-[#525252]" />
                            )}
                          </button>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : null}
      </section>

      {/* Typography & Rules */}
      <section className="grid gap-6 lg:grid-cols-2">
        <div className="ds-panel space-y-3 p-5">
          <div className="flex items-center gap-2 border-b border-[#E0E0E0] pb-2.5">
            <Type className="h-4 w-4 text-[#161616]" />
            <h2 className="text-[15px] font-semibold text-[#161616]">Official Typography</h2>
          </div>
          <div className="space-y-2.5">
            <div className="border border-[#E0E0E0] bg-[#F4F4F4] p-3.5">
              <p className="text-[12px] tracking-[0.32px] text-[#525252]">Heading</p>
              <p className="mt-1 text-[17px] font-semibold text-[#161616]">{brand.headingFont}</p>
            </div>
            <div className="border border-[#E0E0E0] bg-[#F4F4F4] p-3.5">
              <p className="text-[12px] tracking-[0.32px] text-[#525252]">Body Text</p>
              <p className="mt-1 text-[13.5px] font-medium text-[#161616]">{brand.bodyFont}</p>
            </div>
            <div className="border border-[#E0E0E0] bg-[#F4F4F4] p-3.5">
              <p className="text-[12px] tracking-[0.32px] text-[#525252]">Caption &amp; Hashtag</p>
              <p className="mt-1 text-[14px] text-[#161616]">{brand.captionFont}</p>
              <p className="mt-1.5 font-mono text-[12.5px] font-semibold text-[#161616]">
                {brand.officialHashtags}
              </p>
            </div>
          </div>
        </div>

        <div className="ds-panel space-y-3 p-5">
          <div className="border-b border-[#E0E0E0] pb-2.5">
            <h2 className="text-[15px] font-semibold text-[#161616]">Brand Identity Usage Rules</h2>
          </div>
          <ul className="space-y-2">
            {brand.brandRules.map((rule, idx) => (
              <li
                key={rule}
                className="flex items-start gap-2.5 border border-[#E0E0E0] bg-[#F4F4F4] p-3 text-[13px] text-[#161616]"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center bg-[#161616] text-[12px] text-white">
                  {idx + 1}
                </span>
                <span className="flex-1">{rule}</span>
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#525252]" />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
