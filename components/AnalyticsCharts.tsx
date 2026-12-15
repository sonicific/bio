"use client";

import {
  SHOP_EFFICIENCY_CONFIG,
  type AnalyticsDatePreset,
  type AvailableLinkOption,
  type HourlyTrafficPoint,
  type LinkStatRow,
  type PositionStatRow,
  type ReferrerStatRow,
  type RetentionSummary,
  type ShopStatRow,
  type TimeSeriesPoint,
  type WebVitalMetricScore,
  type WebVitalsSummary,
} from "@/lib/posthog-query";
import {
  ArrowDownToLine,
  BarChart3,
  Calendar,
  Check,
  ChevronDown,
  Clock,
  Eye,
  Filter,
  Gauge,
  Globe,
  Link2,
  Percent,
  Repeat,
  Search,
  Sparkles,
  Store,
  TrendingUp,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";

export function fmtNum(n: number): string {
  return new Intl.NumberFormat("vi-VN").format(n);
}

export function fmtPct(n: number): string {
  return `${n.toFixed(1)}%`;
}

// ============================================================================
// 1. Custom Liquid Glass Shop Dropdown (replaces native OS <select>)
// ============================================================================
export function GlassShopDropdown({
  shops,
  selectedShop,
  onChange,
}: {
  shops: Array<{ shopDomain: string; shopName: string }>;
  selectedShop: string;
  onChange: (nextShop: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const activeShop = useMemo(
    () => shops.find((s) => s.shopDomain === selectedShop) || null,
    [shops, selectedShop],
  );

  const filteredShops = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return shops;
    return shops.filter(
      (s) =>
        s.shopName.toLowerCase().includes(q) ||
        s.shopDomain.toLowerCase().includes(q),
    );
  }, [shops, query]);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`liquid-glass-pill inline-flex items-center gap-1.5 h-10 px-3 rounded-full border text-label-sm transition-all cursor-pointer max-w-[168px] ${
          open
            ? "bg-white/95 dark:bg-[#162721]/95 border-[#10B981]/60 dark:border-[#34D399]/55 ring-2 ring-[#10B981]/20 text-light-on-surface dark:text-white"
            : "bg-white/80 dark:bg-[#13201B]/85 border-light-outline-variant/65 dark:border-white/[0.14] hover:border-[#10B981]/50 text-light-on-surface dark:text-[#E5F2EC]"
        }`}
      >
        <Store className="w-3.5 h-3.5 text-[#10B981] shrink-0" />
        <span className="truncate font-medium">
          {activeShop ? activeShop.shopName : "Tất cả Shop"}
        </span>
        {shops.length > 0 && !activeShop && (
          <span className="inline-flex items-center justify-center h-5 px-1.5 rounded-full text-[10px] leading-none font-semibold bg-[#10B981]/14 text-[#047857] dark:text-[#6EE7B7] shrink-0">
            {shops.length}
          </span>
        )}
        <ChevronDown
          className={`w-3.5 h-3.5 text-light-on-surface-variant dark:text-[#9EB5AA] shrink-0 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="listbox"
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.98 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="liquid-glass-card absolute right-0 mt-2 w-72 sm:w-80 rounded-2xl bg-white/95 dark:bg-[#101C18]/96 border border-light-outline-variant/60 dark:border-white/[0.14] p-2 z-50 shadow-xl"
          >
            {shops.length > 4 && (
              <div className="relative mb-1.5 px-1 pt-0.5">
                <Search className="w-3.5 h-3.5 absolute left-3.5 top-1/2 -translate-y-1/2 text-light-on-surface-variant dark:text-[#9EB5AA]" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Tìm nhanh shop..."
                  className="w-full pl-8 pr-7 py-1.5 rounded-xl bg-light-surface-container/80 dark:bg-white/[0.06] border border-light-outline-variant/40 dark:border-white/[0.10] text-label-sm text-light-on-surface dark:text-white placeholder:text-light-on-surface-variant/65 focus:outline-none focus:ring-2 focus:ring-[#10B981]/40"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Xóa tìm kiếm"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-light-on-surface-variant hover:text-light-on-surface dark:text-[#9EB5AA] cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>
            )}

            <div className="max-h-64 overflow-y-auto flex flex-col gap-0.5">
              <button
                type="button"
                role="option"
                aria-selected={selectedShop === "all"}
                onClick={() => {
                  onChange("all");
                  setOpen(false);
                }}
                className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-left transition-colors cursor-pointer ${
                  selectedShop === "all"
                    ? "bg-[#10B981]/14 dark:bg-[#10B981]/20 text-[#047857] dark:text-[#6EE7B7]"
                    : "text-light-on-surface dark:text-[#E5F2EC] hover:bg-light-surface-container/80 dark:hover:bg-white/[0.07]"
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="w-7 h-7 rounded-lg bg-[#10B981]/15 flex items-center justify-center text-[#047857] dark:text-[#34D399] shrink-0">
                    <Globe className="w-3.5 h-3.5" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-label-sm font-semibold truncate">
                      Tất cả Shop (Toàn Web)
                    </div>
                    <div className="text-[11px] text-light-on-surface-variant dark:text-[#9EB5AA]">
                      Tổng hợp {shops.length} shop hoạt động
                    </div>
                  </div>
                </div>
                {selectedShop === "all" && (
                  <Check className="w-4 h-4 shrink-0 text-[#10B981]" />
                )}
              </button>

              {filteredShops.length > 0 && (
                <div className="my-1 border-t border-light-outline-variant/30 dark:border-white/[0.08]" />
              )}

              {filteredShops.map((shop) => {
                const isSelected = selectedShop === shop.shopDomain;
                return (
                  <button
                    key={shop.shopDomain}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => {
                      onChange(shop.shopDomain);
                      setOpen(false);
                    }}
                    className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-left transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-[#10B981]/14 dark:bg-[#10B981]/20 text-[#047857] dark:text-[#6EE7B7]"
                        : "text-light-on-surface dark:text-[#E5F2EC] hover:bg-light-surface-container/80 dark:hover:bg-white/[0.07]"
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-label-sm font-medium truncate">
                        {shop.shopName}
                      </div>
                      <div className="text-[11px] font-mono text-light-on-surface-variant dark:text-[#9EB5AA] truncate">
                        {shop.shopDomain}
                      </div>
                    </div>
                    {isSelected && (
                      <Check className="w-4 h-4 shrink-0 text-[#10B981]" />
                    )}
                  </button>
                );
              })}

              {shops.length > 0 && filteredShops.length === 0 && (
                <p className="py-4 text-center text-body-sm text-light-on-surface-variant dark:text-[#9EB5AA]">
                  Không tìm thấy shop khớp &ldquo;{query}&rdquo;
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ============================================================================
// 1b. Custom Liquid Glass Link Dropdown (dedicated selector for links)
// ============================================================================
export function GlassLinkDropdown({
  links,
  selectedLink,
  onChange,
}: {
  links: AvailableLinkOption[];
  selectedLink: string;
  onChange: (nextLink: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const activeLink = useMemo(
    () => links.find((l) => l.linkKey === selectedLink) || null,
    [links, selectedLink],
  );

  const filteredLinks = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return links;
    return links.filter(
      (l) =>
        l.linkTitle.toLowerCase().includes(q) ||
        l.linkDomain.toLowerCase().includes(q) ||
        l.linkUrl.toLowerCase().includes(q) ||
        l.shopDomain.toLowerCase().includes(q),
    );
  }, [links, query]);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`liquid-glass-pill inline-flex items-center gap-1.5 h-10 px-3 rounded-full border text-label-sm transition-all cursor-pointer max-w-[168px] ${
          open
            ? "bg-white/95 dark:bg-[#162721]/95 border-[#10B981]/60 dark:border-[#34D399]/55 ring-2 ring-[#10B981]/20 text-light-on-surface dark:text-white"
            : "bg-white/80 dark:bg-[#13201B]/85 border-light-outline-variant/65 dark:border-white/[0.14] hover:border-[#10B981]/50 text-light-on-surface dark:text-[#E5F2EC]"
        }`}
      >
        <Link2 className="w-3.5 h-3.5 text-[#EA580C] dark:text-[#FB923C] shrink-0" />
        <span className="truncate font-medium">
          {activeLink ? activeLink.linkTitle : "Tất cả Link"}
        </span>
        {links.length > 0 && !activeLink && (
          <span className="inline-flex items-center justify-center h-5 px-1.5 rounded-full text-[10px] leading-none font-semibold bg-[#EA580C]/12 dark:bg-[#F97316]/20 text-[#EA580C] dark:text-[#FB923C] shrink-0">
            {links.length}
          </span>
        )}
        <ChevronDown
          className={`w-3.5 h-3.5 text-light-on-surface-variant dark:text-[#9EB5AA] shrink-0 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="listbox"
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.98 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="liquid-glass-card absolute right-0 mt-2 w-72 sm:w-80 rounded-2xl bg-white/95 dark:bg-[#101C18]/96 border border-light-outline-variant/60 dark:border-white/[0.14] p-2 z-50 shadow-xl"
          >
            {links.length > 4 && (
              <div className="relative mb-1.5 px-1 pt-0.5">
                <Search className="w-3.5 h-3.5 absolute left-3.5 top-1/2 -translate-y-1/2 text-light-on-surface-variant dark:text-[#9EB5AA]" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Tìm nhanh link, domain..."
                  className="w-full pl-8 pr-7 py-1.5 rounded-xl bg-light-surface-container/80 dark:bg-white/[0.06] border border-light-outline-variant/40 dark:border-white/[0.10] text-label-sm text-light-on-surface dark:text-white placeholder:text-light-on-surface-variant/65 focus:outline-none focus:ring-2 focus:ring-[#10B981]/40"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Xóa tìm kiếm"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-light-on-surface-variant hover:text-light-on-surface dark:text-[#9EB5AA] cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>
            )}

            <div className="max-h-64 overflow-y-auto flex flex-col gap-0.5">
              <button
                type="button"
                role="option"
                aria-selected={selectedLink === "all"}
                onClick={() => {
                  onChange("all");
                  setOpen(false);
                }}
                className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-left transition-colors cursor-pointer ${
                  selectedLink === "all"
                    ? "bg-[#10B981]/14 dark:bg-[#10B981]/20 text-[#047857] dark:text-[#6EE7B7]"
                    : "text-light-on-surface dark:text-[#E5F2EC] hover:bg-light-surface-container/80 dark:hover:bg-white/[0.07]"
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="w-7 h-7 rounded-lg bg-[#EA580C]/14 dark:bg-[#F97316]/20 flex items-center justify-center text-[#EA580C] dark:text-[#FB923C] shrink-0">
                    <Link2 className="w-3.5 h-3.5" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-label-sm font-semibold truncate">
                      Tất cả Link
                    </div>
                    <div className="text-[11px] text-light-on-surface-variant dark:text-[#9EB5AA]">
                      Tổng hợp {links.length} link có tương tác
                    </div>
                  </div>
                </div>
                {selectedLink === "all" && (
                  <Check className="w-4 h-4 shrink-0 text-[#10B981]" />
                )}
              </button>

              {filteredLinks.length > 0 && (
                <div className="my-1 border-t border-light-outline-variant/30 dark:border-white/[0.08]" />
              )}

              {filteredLinks.map((item) => {
                const isSelected = selectedLink === item.linkKey;
                return (
                  <button
                    key={item.linkKey}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => {
                      onChange(item.linkKey);
                      setOpen(false);
                    }}
                    className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-left transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-[#10B981]/14 dark:bg-[#10B981]/20 text-[#047857] dark:text-[#6EE7B7]"
                        : "text-light-on-surface dark:text-[#E5F2EC] hover:bg-light-surface-container/80 dark:hover:bg-white/[0.07]"
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="text-label-sm font-medium truncate">
                        {item.linkTitle}
                      </div>
                      <div className="text-[11px] font-mono text-light-on-surface-variant dark:text-[#9EB5AA] truncate">
                        {item.linkDomain || item.linkUrl}
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="px-1.5 py-0.5 rounded-md bg-light-surface-container dark:bg-white/[0.08] text-[10px] font-semibold tabular-nums text-light-on-surface-variant dark:text-[#B4C7BE]">
                        {item.copyCount > 0
                          ? `${fmtNum(item.copyCount)} copy`
                          : item.clickCount > 0
                            ? `${fmtNum(item.clickCount)} click`
                            : `${fmtNum(item.impressions)} view`}
                      </span>
                      {isSelected && (
                        <Check className="w-4 h-4 shrink-0 text-[#10B981]" />
                      )}
                    </div>
                  </button>
                );
              })}

              {links.length === 0 && (
                <p className="py-4 text-center text-body-sm text-light-on-surface-variant dark:text-[#9EB5AA]">
                  Chưa có dữ liệu link trong khoảng thời gian này.
                </p>
              )}

              {links.length > 0 && filteredLinks.length === 0 && (
                <p className="py-4 text-center text-body-sm text-light-on-surface-variant dark:text-[#9EB5AA]">
                  Không tìm thấy link khớp &ldquo;{query}&rdquo;
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ============================================================================
// 2. Custom Liquid Glass Date Range Select Dropdown (Presets + Custom GMT+7)
// ============================================================================
const DATE_PRESET_OPTIONS: Array<{
  value: Exclude<AnalyticsDatePreset, "custom">;
  label: string;
}> = [
  { value: "today", label: "Hôm nay" },
  { value: "yesterday", label: "Hôm qua" },
  { value: "7d", label: "7 ngày" },
  { value: "this_week", label: "Tuần này" },
  { value: "30d", label: "30 ngày" },
  { value: "this_month", label: "Tháng này" },
  { value: "90d", label: "90 ngày" },
  { value: "12m", label: "12 tháng" },
];

export function GlassDateRangeDropdown({
  preset,
  fromDate,
  toDate,
  onSelectPreset,
  onApplyCustom,
}: {
  preset: AnalyticsDatePreset;
  fromDate: string;
  toDate: string;
  onSelectPreset: (nextPreset: Exclude<AnalyticsDatePreset, "custom">) => void;
  onApplyCustom: (from: string, to: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [showCustom, setShowCustom] = useState(preset === "custom");
  const [draftFrom, setDraftFrom] = useState(fromDate);
  const [draftTo, setDraftTo] = useState(toDate);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const activeLabel = useMemo(() => {
    if (preset === "custom" && fromDate && toDate) {
      return `${fromDate.slice(5)} → ${toDate.slice(5)}`;
    }
    return (
      DATE_PRESET_OPTIONS.find((opt) => opt.value === preset)?.label ??
      "Tháng này"
    );
  }, [preset, fromDate, toDate]);

  const handleToggle = () => {
    if (!open) {
      setDraftFrom(fromDate);
      setDraftTo(toDate);
      setShowCustom(preset === "custom");
    }
    setOpen((prev) => !prev);
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={handleToggle}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`liquid-glass-pill inline-flex items-center gap-1.5 h-10 px-3 rounded-full border text-label-sm transition-all cursor-pointer whitespace-nowrap ${
          open
            ? "bg-white/95 dark:bg-[#162721]/95 border-[#10B981]/60 dark:border-[#34D399]/55 ring-2 ring-[#10B981]/20 text-light-on-surface dark:text-white"
            : "bg-white/80 dark:bg-[#13201B]/85 border-light-outline-variant/65 dark:border-white/[0.14] hover:border-[#10B981]/50 text-light-on-surface dark:text-[#E5F2EC]"
        }`}
      >
        <Calendar className="w-3.5 h-3.5 text-[#10B981] shrink-0" />
        <span className="font-medium">{activeLabel}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-light-on-surface-variant dark:text-[#9EB5AA] shrink-0 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="listbox"
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.98 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="liquid-glass-card absolute right-0 mt-2 w-72 sm:w-80 rounded-2xl bg-white/96 dark:bg-[#101C18]/96 border border-light-outline-variant/60 dark:border-white/[0.14] p-3 z-50 shadow-xl flex flex-col gap-2.5"
          >
            <div className="flex items-center justify-between px-1">
              <span className="text-label-sm font-semibold text-light-on-surface dark:text-white">
                Khoảng thời gian (GMT+7)
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="text-light-on-surface-variant hover:text-light-on-surface dark:text-[#9EB5AA] cursor-pointer"
                aria-label="Đóng"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-1.5">
              {DATE_PRESET_OPTIONS.map((opt) => {
                const isSelected = preset === opt.value && !showCustom;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => {
                      onSelectPreset(opt.value);
                      setShowCustom(false);
                      setOpen(false);
                    }}
                    className={`flex items-center justify-between gap-1.5 px-3 py-2 rounded-xl text-left text-label-sm transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-[#10B981]/14 dark:bg-[#10B981]/20 text-[#047857] dark:text-[#6EE7B7] font-semibold"
                        : "text-light-on-surface dark:text-[#E5F2EC] hover:bg-light-surface-container/80 dark:hover:bg-white/[0.07]"
                    }`}
                  >
                    <span>{opt.label}</span>
                    {isSelected && (
                      <Check className="w-3.5 h-3.5 shrink-0 text-[#10B981]" />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="border-t border-light-outline-variant/30 dark:border-white/[0.08] pt-2">
              <button
                type="button"
                onClick={() => setShowCustom((prev) => !prev)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-label-sm transition-colors cursor-pointer ${
                  showCustom || preset === "custom"
                    ? "bg-[#10B981]/12 dark:bg-[#10B981]/18 text-[#047857] dark:text-[#6EE7B7] font-semibold"
                    : "text-light-on-surface-variant dark:text-[#9EB5AA] hover:bg-light-surface-container/80 dark:hover:bg-white/[0.07]"
                }`}
              >
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  Tuỳ chọn ngày cụ thể
                </span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    showCustom ? "rotate-180" : ""
                  }`}
                />
              </button>

              {showCustom && (
                <div className="mt-2.5 px-1 flex flex-col gap-2.5">
                  <div className="grid grid-cols-2 gap-2">
                    <label className="flex flex-col gap-1 text-[11px] font-medium text-light-on-surface-variant dark:text-[#9EB5AA]">
                      <span>Từ ngày</span>
                      <input
                        type="date"
                        value={draftFrom}
                        max={draftTo || undefined}
                        onChange={(e) => setDraftFrom(e.target.value)}
                        className="w-full px-2.5 py-1.5 rounded-xl bg-light-surface-container/80 dark:bg-white/[0.06] border border-light-outline-variant/60 dark:border-white/[0.12] text-xs text-light-on-surface dark:text-white focus:outline-none focus:ring-2 focus:ring-[#10B981]/50"
                      />
                    </label>
                    <label className="flex flex-col gap-1 text-[11px] font-medium text-light-on-surface-variant dark:text-[#9EB5AA]">
                      <span>Đến ngày</span>
                      <input
                        type="date"
                        value={draftTo}
                        min={draftFrom || undefined}
                        onChange={(e) => setDraftTo(e.target.value)}
                        className="w-full px-2.5 py-1.5 rounded-xl bg-light-surface-container/80 dark:bg-white/[0.06] border border-light-outline-variant/60 dark:border-white/[0.12] text-xs text-light-on-surface dark:text-white focus:outline-none focus:ring-2 focus:ring-[#10B981]/50"
                      />
                    </label>
                  </div>

                  <button
                    type="button"
                    disabled={!draftFrom || !draftTo}
                    onClick={() => {
                      if (draftFrom && draftTo) {
                        onApplyCustom(draftFrom, draftTo);
                        setOpen(false);
                      }
                    }}
                    className="w-full py-2 rounded-full bg-light-primary dark:bg-[#10B981] text-white dark:text-[#052E20] text-label-sm font-semibold hover:opacity-90 transition-opacity cursor-pointer disabled:opacity-50"
                  >
                    Áp dụng khoảng ngày
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ============================================================================
// 3. Smooth Area / Line / Bar Trend Chart (SVG)
// ============================================================================
type ChartMode = "trend" | "conversion" | "bar";

interface SvgPoint {
  x: number;
  y: number;
}

function buildSmoothPath(points: SvgPoint[]): string {
  if (points.length === 0) return "";
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;
  if (points.length === 2) {
    return `M ${points[0].x} ${points[0].y} L ${points[1].x} ${points[1].y}`;
  }

  let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[Math.max(0, i - 1)];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[Math.min(points.length - 1, i + 2)];

    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;

    d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }
  return d;
}

function buildAreaPath(points: SvgPoint[], baseY: number): string {
  if (points.length === 0) return "";
  const linePath = buildSmoothPath(points);
  const last = points[points.length - 1];
  const first = points[0];
  return `${linePath} L ${last.x.toFixed(1)} ${baseY.toFixed(1)} L ${first.x.toFixed(1)} ${baseY.toFixed(1)} Z`;
}

function formatAxisLabel(
  bucket: string,
  bucketUnit: "hour" | "day" | "week" | "month",
): string {
  if (bucketUnit === "hour") return bucket;
  if (bucketUnit === "month") return bucket;
  if (bucketUnit === "week") return `W ${bucket.slice(5)}`;
  return bucket.slice(5);
}

export function SmoothTrendChart({
  data,
  bucketUnit,
}: {
  data: TimeSeriesPoint[];
  bucketUnit: "hour" | "day" | "week" | "month";
}) {
  const [mode, setMode] = useState<ChartMode>("trend");
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const width = 760;
  const height = 250;
  const pad = { top: 18, right: 18, bottom: 32, left: 48 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const baseY = pad.top + plotH;

  const activeIdx =
    hoveredIdx !== null && hoveredIdx < data.length
      ? hoveredIdx
      : data.length > 0
        ? data.length - 1
        : null;
  const activePoint = activeIdx !== null ? data[activeIdx] : null;

  const maxMetric = useMemo(() => {
    if (mode === "conversion") {
      const m = Math.max(10, ...data.map((d) => d.copyRatePct));
      return Math.min(100, Math.ceil(m / 10) * 10);
    }
    const raw = Math.max(
      4,
      ...data.map((d) =>
        Math.max(d.uniqueVisitors, d.visits, d.linkCopies, d.linkClicks),
      ),
    );
    const mag = Math.pow(10, Math.floor(Math.log10(raw)));
    return Math.ceil(raw / mag) * mag;
  }, [data, mode]);

  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((ratio) => ({
    value: Math.round(maxMetric * ratio),
    y: baseY - plotH * ratio,
  }));

  const xFor = (i: number) =>
    data.length <= 1
      ? pad.left + plotW / 2
      : pad.left + (i / (data.length - 1)) * plotW;

  const yFor = (val: number) =>
    baseY - (Math.max(0, Math.min(val, maxMetric)) / maxMetric) * plotH;

  const visitorPts: SvgPoint[] = data.map((d, i) => ({
    x: xFor(i),
    y: yFor(d.uniqueVisitors),
  }));
  const visitPts: SvgPoint[] = data.map((d, i) => ({
    x: xFor(i),
    y: yFor(d.visits),
  }));
  const copyPts: SvgPoint[] = data.map((d, i) => ({
    x: xFor(i),
    y: yFor(d.linkCopies),
  }));
  const ratePts: SvgPoint[] = data.map((d, i) => ({
    x: xFor(i),
    y: yFor(d.copyRatePct),
  }));

  const labelStep = Math.max(1, Math.ceil(data.length / 8));

  return (
    <div className="flex flex-col gap-3.5">
      {/* Header row: mode pills + legends + live badge */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="inline-flex items-center gap-1 p-1 rounded-full bg-light-surface-container/85 dark:bg-white/[0.06]">
          <button
            type="button"
            onClick={() => setMode("trend")}
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-label-sm transition-all cursor-pointer ${
              mode === "trend"
                ? "bg-white dark:bg-white/[0.16] text-[#2563EB] dark:text-[#60A5FA] font-semibold shadow-xs"
                : "text-light-on-surface-variant dark:text-[#9EB5AA] hover:text-light-on-surface dark:hover:text-white"
            }`}
          >
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Truy cập &amp; Copy Link</span>
          </button>
          <button
            type="button"
            onClick={() => setMode("conversion")}
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-label-sm transition-all cursor-pointer ${
              mode === "conversion"
                ? "bg-white dark:bg-white/[0.16] text-[#16A34A] dark:text-[#34D399] font-semibold shadow-xs"
                : "text-light-on-surface-variant dark:text-[#9EB5AA] hover:text-light-on-surface dark:hover:text-white"
            }`}
          >
            <Percent className="w-3.5 h-3.5" />
            <span>Tỷ lệ Copy (%)</span>
          </button>
          <button
            type="button"
            onClick={() => setMode("bar")}
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-label-sm transition-all cursor-pointer ${
              mode === "bar"
                ? "bg-white dark:bg-white/[0.16] text-[#7C3AED] dark:text-[#A78BFA] font-semibold shadow-xs"
                : "text-light-on-surface-variant dark:text-[#9EB5AA] hover:text-light-on-surface dark:hover:text-white"
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            <span>Cột so sánh</span>
          </button>
        </div>

        {/* Legends */}
        <div className="flex flex-wrap items-center gap-3 text-label-sm">
          {mode === "conversion" ? (
            <span className="inline-flex items-center gap-1.5 text-light-on-surface-variant dark:text-[#B4C7BE]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
              Conversion Rate (%)
            </span>
          ) : (
            <>
              <span className="inline-flex items-center gap-1.5 text-light-on-surface-variant dark:text-[#B4C7BE]">
                <span className="w-2.5 h-2.5 rounded-full bg-[#3B82F6]" />
                Visitors
              </span>
              <span className="inline-flex items-center gap-1.5 text-light-on-surface-variant dark:text-[#B4C7BE]">
                <span className="w-2.5 h-2.5 rounded-full bg-[#8B5CF6]" />
                Page Views
              </span>
              <span className="inline-flex items-center gap-1.5 text-light-on-surface-variant dark:text-[#B4C7BE]">
                <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
                Copy Links
              </span>
            </>
          )}
        </div>
      </div>

      {/* Live readout pill */}
      {activePoint && (
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 px-3.5 py-2 rounded-xl bg-light-surface-container/65 dark:bg-white/[0.05] border border-light-outline-variant/30 dark:border-white/[0.08] text-xs">
          <span className="font-mono font-semibold text-light-on-surface dark:text-white">
            {activePoint.bucket}
          </span>
          <span className="text-[#2563EB] dark:text-[#60A5FA] font-semibold">
            Visitors: {fmtNum(activePoint.uniqueVisitors)}
          </span>
          <span className="text-[#7C3AED] dark:text-[#A78BFA] font-semibold">
            Views: {fmtNum(activePoint.visits)}
          </span>
          <span className="text-[#0891B2] dark:text-[#22D3EE] font-semibold">
            Engaged: {fmtNum(activePoint.engagedVisitors ?? 0)}
          </span>
          <span className="text-[#EA580C] dark:text-[#FB923C] font-semibold">
            Copy Links: {fmtNum(activePoint.linkCopies)}
          </span>
          <span className="text-[#D97706] dark:text-[#FBBF24] font-medium">
            Clicks: {fmtNum(activePoint.linkClicks)}
          </span>
          <span className="text-[#16A34A] dark:text-[#34D399] font-bold">
            CVR: {fmtPct(activePoint.copyRatePct)}
          </span>
        </div>
      )}

      {data.length === 0 ? (
        <div className="h-56 flex flex-col items-center justify-center text-body-sm text-light-on-surface-variant dark:text-[#9EB5AA] gap-2 rounded-xl bg-light-surface-container/40 dark:bg-white/[0.03]">
          <BarChart3 className="w-6 h-6 opacity-50" />
          <p>Chưa có dữ liệu sự kiện trong khoảng thời gian đã chọn.</p>
        </div>
      ) : (
        <div className="w-full overflow-x-auto">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="w-full min-w-[520px] h-60 select-none overflow-visible"
            onMouseLeave={() => setHoveredIdx(null)}
          >
            <defs>
              <linearGradient id="gradVisitors" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.26" />
                <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.01" />
              </linearGradient>
              <linearGradient id="gradCopies" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10B981" stopOpacity="0.24" />
                <stop offset="100%" stopColor="#10B981" stopOpacity="0.01" />
              </linearGradient>
              <linearGradient id="gradRate" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10B981" stopOpacity="0.32" />
                <stop offset="100%" stopColor="#10B981" stopOpacity="0.02" />
              </linearGradient>
            </defs>

            {/* Horizontal grid lines + Y-axis labels */}
            {yTicks.map((t, idx) => (
              <g key={idx}>
                <line
                  x1={pad.left}
                  y1={t.y}
                  x2={width - pad.right}
                  y2={t.y}
                  className="stroke-light-outline-variant/35 dark:stroke-white/[0.08]"
                  strokeDasharray={idx === 0 ? undefined : "3 4"}
                  strokeWidth={1}
                />
                <text
                  x={pad.left - 8}
                  y={t.y + 4}
                  textAnchor="end"
                  className="fill-light-on-surface-variant dark:fill-[#8DA599] text-[10px] font-mono"
                >
                  {mode === "conversion" ? `${t.value}%` : fmtNum(t.value)}
                </text>
              </g>
            ))}

            {/* Plot contents */}
            {mode === "trend" && (
              <>
                {data.length > 1 && (
                  <>
                    <path d={buildAreaPath(visitorPts, baseY)} fill="url(#gradVisitors)" />
                    <path d={buildAreaPath(copyPts, baseY)} fill="url(#gradCopies)" />
                    <path
                      d={buildSmoothPath(visitPts)}
                      fill="none"
                      stroke="#8B5CF6"
                      strokeWidth={1.75}
                      strokeDasharray="4 4"
                      opacity={0.75}
                    />
                    <path
                      d={buildSmoothPath(visitorPts)}
                      fill="none"
                      stroke="#3B82F6"
                      strokeWidth={2.5}
                      strokeLinecap="round"
                    />
                    <path
                      d={buildSmoothPath(copyPts)}
                      fill="none"
                      stroke="#10B981"
                      strokeWidth={2.5}
                      strokeLinecap="round"
                    />
                  </>
                )}
                {data.length <= 2 &&
                  data.map((d, i) => (
                    <g key={`pt-${d.bucket}`}>
                      <circle
                        cx={visitPts[i].x}
                        cy={visitPts[i].y}
                        r={5}
                        fill="#8B5CF6"
                        stroke="#ffffff"
                        strokeWidth={2}
                      />
                      <circle
                        cx={visitorPts[i].x}
                        cy={visitorPts[i].y}
                        r={5.5}
                        fill="#3B82F6"
                        stroke="#ffffff"
                        strokeWidth={2}
                      />
                      <circle
                        cx={copyPts[i].x}
                        cy={copyPts[i].y}
                        r={5.5}
                        fill="#10B981"
                        stroke="#ffffff"
                        strokeWidth={2}
                      />
                    </g>
                  ))}
              </>
            )}

            {mode === "conversion" && (
              <>
                {data.length > 1 && (
                  <>
                    <path d={buildAreaPath(ratePts, baseY)} fill="url(#gradRate)" />
                    <path
                      d={buildSmoothPath(ratePts)}
                      fill="none"
                      stroke="#10B981"
                      strokeWidth={2.75}
                      strokeLinecap="round"
                    />
                  </>
                )}
                {data.length <= 2 &&
                  data.map((d, i) => (
                    <circle
                      key={`rpt-${d.bucket}`}
                      cx={ratePts[i].x}
                      cy={ratePts[i].y}
                      r={5.5}
                      fill="#10B981"
                      stroke="#ffffff"
                      strokeWidth={2}
                    />
                  ))}
              </>
            )}

            {mode === "bar" &&
              data.map((d, i) => {
                const slotW = plotW / Math.max(data.length, 1);
                const barW = Math.max(4, Math.min(12, slotW * 0.24));
                const cx = pad.left + slotW * (i + 0.5);
                const hVis = Math.max(
                  d.uniqueVisitors > 0 ? 3 : 0,
                  baseY - yFor(d.uniqueVisitors),
                );
                const hViews = Math.max(
                  d.visits > 0 ? 3 : 0,
                  baseY - yFor(d.visits),
                );
                const hCopy = Math.max(
                  d.linkCopies > 0 ? 3 : 0,
                  baseY - yFor(d.linkCopies),
                );
                return (
                  <g key={d.bucket}>
                    <rect
                      x={cx - barW * 1.6}
                      y={baseY - hVis}
                      width={barW}
                      height={hVis}
                      rx={3}
                      fill="#3B82F6"
                      opacity={activeIdx === i ? 1 : 0.85}
                    />
                    <rect
                      x={cx - barW * 0.5}
                      y={baseY - hViews}
                      width={barW}
                      height={hViews}
                      rx={3}
                      fill="#8B5CF6"
                      opacity={activeIdx === i ? 1 : 0.78}
                    />
                    <rect
                      x={cx + barW * 0.6}
                      y={baseY - hCopy}
                      width={barW}
                      height={hCopy}
                      rx={3}
                      fill="#10B981"
                      opacity={activeIdx === i ? 1 : 0.9}
                    />
                  </g>
                );
              })}

            {/* Hover crosshair & active dots */}
            {activeIdx !== null && mode !== "bar" && (
              <g>
                <line
                  x1={xFor(activeIdx)}
                  y1={pad.top}
                  x2={xFor(activeIdx)}
                  y2={baseY}
                  className="stroke-light-primary/35 dark:stroke-[#34D399]/35"
                  strokeWidth={1.25}
                  strokeDasharray="3 3"
                />
                {mode === "trend" ? (
                  <>
                    <circle
                      cx={visitorPts[activeIdx].x}
                      cy={visitorPts[activeIdx].y}
                      r={4.5}
                      fill="#3B82F6"
                      stroke="#ffffff"
                      strokeWidth={2}
                    />
                    <circle
                      cx={copyPts[activeIdx].x}
                      cy={copyPts[activeIdx].y}
                      r={4.5}
                      fill="#10B981"
                      stroke="#ffffff"
                      strokeWidth={2}
                    />
                  </>
                ) : (
                  <circle
                    cx={ratePts[activeIdx].x}
                    cy={ratePts[activeIdx].y}
                    r={5}
                    fill="#10B981"
                    stroke="#ffffff"
                    strokeWidth={2}
                  />
                )}
              </g>
            )}

            {/* X-axis labels */}
            {data.map((d, i) => {
              const show = i % labelStep === 0 || i === data.length - 1;
              if (!show) return null;
              const cx =
                mode === "bar"
                  ? pad.left + (plotW / data.length) * (i + 0.5)
                  : xFor(i);
              return (
                <text
                  key={d.bucket}
                  x={cx}
                  y={height - 8}
                  textAnchor="middle"
                  className="fill-light-on-surface-variant dark:fill-[#8DA599] text-[10px] font-mono"
                >
                  {formatAxisLabel(d.bucket, bucketUnit)}
                </text>
              );
            })}

            {/* Invisible interactive hover zones */}
            {data.map((d, i) => {
              const slotW = plotW / Math.max(data.length, 1);
              const rx =
                mode === "bar"
                  ? pad.left + slotW * i
                  : Math.max(pad.left, xFor(i) - slotW / 2);
              return (
                <rect
                  key={`hit-${d.bucket}`}
                  x={rx}
                  y={pad.top}
                  width={Math.max(12, slotW)}
                  height={plotH}
                  fill="transparent"
                  className="cursor-crosshair"
                  onMouseEnter={() => setHoveredIdx(i)}
                  onClick={() => setHoveredIdx(i)}
                />
              );
            })}
          </svg>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 4. Visitor Conversion Donut Chart (inspired by user screenshot)
// ============================================================================
export function ConversionDonutChart({
  uniqueVisitors,
  uniqueCopiers,
  uniqueClickers,
  conversionRate,
}: {
  uniqueVisitors: number;
  uniqueCopiers: number;
  uniqueClickers: number;
  conversionRate: number;
}) {
  const nonCopiers = Math.max(0, uniqueVisitors - uniqueCopiers);
  const clampedPct = Math.max(0, Math.min(100, conversionRate));
  const r = 46;
  const circumference = 2 * Math.PI * r;
  const copyDash = (clampedPct / 100) * circumference;
  const restDash = Math.max(0, circumference - copyDash);

  return (
    <div className="flex flex-col sm:flex-row items-center gap-5 py-1">
      <div className="relative w-32 h-32 shrink-0 flex items-center justify-center">
        <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
          <circle
            cx="60"
            cy="60"
            r={r}
            fill="none"
            strokeWidth="12"
            className="stroke-light-surface-container dark:stroke-white/[0.08]"
          />
          {uniqueVisitors > 0 && (
            <>
              <circle
                cx="60"
                cy="60"
                r={r}
                fill="none"
                stroke="#3B82F6"
                strokeWidth="12"
                strokeDasharray={`${restDash} ${circumference}`}
                strokeDashoffset={-copyDash}
                strokeLinecap="butt"
                opacity={0.78}
              />
              <circle
                cx="60"
                cy="60"
                r={r}
                fill="none"
                stroke="#10B981"
                strokeWidth="12"
                strokeDasharray={`${copyDash} ${circumference}`}
                strokeLinecap="round"
              />
            </>
          )}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="font-headline text-xl font-bold text-[#16A34A] dark:text-[#34D399] tabular-nums">
            {fmtPct(conversionRate)}
          </span>
          <span className="text-[10px] font-medium text-light-on-surface-variant dark:text-[#9EB5AA]">
            Copy Rate
          </span>
        </div>
      </div>

      <div className="flex-1 w-full grid grid-cols-1 gap-2.5">
        <div className="flex items-center justify-between gap-3 p-2.5 rounded-xl bg-[#10B981]/[0.08] dark:bg-[#10B981]/[0.12] border border-[#10B981]/20">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2.5 h-2.5 rounded-full bg-[#10B981] shrink-0" />
            <span className="text-body-sm text-light-on-surface-variant dark:text-[#C8D8D0] truncate">
              Khách đã Copy Link
            </span>
          </div>
          <span className="font-headline text-lg font-bold text-[#16A34A] dark:text-[#34D399] tabular-nums">
            {fmtNum(uniqueCopiers)}
          </span>
        </div>

        <div className="flex items-center justify-between gap-3 p-2.5 rounded-xl bg-[#3B82F6]/[0.07] dark:bg-[#3B82F6]/[0.10] border border-[#3B82F6]/20">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2.5 h-2.5 rounded-full bg-[#3B82F6] shrink-0" />
            <span className="text-body-sm text-light-on-surface-variant dark:text-[#C8D8D0] truncate">
              Khách chưa Copy Link
            </span>
          </div>
          <span className="font-headline text-lg font-bold text-[#2563EB] dark:text-[#60A5FA] tabular-nums">
            {fmtNum(nonCopiers)}
          </span>
        </div>

        <div className="flex items-center justify-between gap-3 px-2.5 py-1.5 rounded-xl bg-light-surface-container/60 dark:bg-white/[0.04]">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B] shrink-0" />
            <span className="text-xs text-light-on-surface-variant dark:text-[#9EB5AA] truncate">
              Khách Click mở Link trực tiếp
            </span>
          </div>
          <span className="font-headline text-sm font-bold text-[#D97706] dark:text-[#FBBF24] tabular-nums">
            {fmtNum(uniqueClickers)}
          </span>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 5. Traffic Source Donut Chart
// ============================================================================
const SOURCE_COLORS = [
  "#3B82F6",
  "#10B981",
  "#8B5CF6",
  "#F59E0B",
  "#EC4899",
  "#06B6D4",
];

export function TrafficSourceDonut({
  referrers,
}: {
  referrers: ReferrerStatRow[];
}) {
  const top = referrers.slice(0, 6);
  const totalVisits = top.reduce((acc, r) => acc + r.visits, 0);
  const r = 42;
  const circumference = 2 * Math.PI * r;

  const segments = top.reduce<
    Array<{
      source: string;
      visits: number;
      copyRatePct: number;
      color: string;
      dash: number;
      offset: number;
      sharePct: number;
    }>
  >((acc, row, idx) => {
    const prevOffset =
      acc.length > 0 ? acc[acc.length - 1].offset + acc[acc.length - 1].dash : 0;
    const share = totalVisits > 0 ? row.visits / totalVisits : 0;
    const dash = share * circumference;
    acc.push({
      source: row.source === "direct" ? "Trực tiếp (Direct)" : row.source,
      visits: row.visits,
      copyRatePct: row.copyRatePct,
      color: SOURCE_COLORS[idx % SOURCE_COLORS.length],
      dash,
      offset: prevOffset,
      sharePct: Math.round(share * 1000) / 10,
    });
    return acc;
  }, []);

  if (top.length === 0) {
    return (
      <div className="py-8 flex flex-col items-center justify-center gap-1.5 text-center text-body-sm text-light-on-surface-variant dark:text-[#9EB5AA]">
        <Globe className="w-6 h-6 opacity-45" />
        <p>Chưa có dữ liệu nguồn traffic.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col sm:flex-row items-center gap-5 py-1">
      <div className="relative w-28 h-28 shrink-0 flex items-center justify-center">
        <svg viewBox="0 0 110 110" className="w-full h-full -rotate-90">
          <circle
            cx="55"
            cy="55"
            r={r}
            fill="none"
            strokeWidth="12"
            className="stroke-light-surface-container dark:stroke-white/[0.08]"
          />
          {segments.map((seg) => (
            <circle
              key={seg.source}
              cx="55"
              cy="55"
              r={r}
              fill="none"
              stroke={seg.color}
              strokeWidth="12"
              strokeDasharray={`${Math.max(0, seg.dash - 1.5)} ${circumference}`}
              strokeDashoffset={-seg.offset}
            />
          ))}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="font-headline text-sm font-bold text-light-on-surface dark:text-white tabular-nums">
            {fmtNum(totalVisits)}
          </span>
          <span className="text-[10px] text-light-on-surface-variant dark:text-[#9EB5AA]">
            Lượt xem
          </span>
        </div>
      </div>

      <div className="flex-1 w-full flex flex-col gap-1.5">
        {segments.map((seg) => (
          <div
            key={seg.source}
            className="flex items-center justify-between gap-2 text-body-sm py-1 border-b border-light-outline-variant/25 dark:border-white/[0.06] last:border-0"
          >
            <div className="flex items-center gap-2 min-w-0">
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ backgroundColor: seg.color }}
              />
              <span className="truncate font-medium text-light-on-surface dark:text-[#E5F2EC]">
                {seg.source}
              </span>
            </div>
            <div className="flex items-center gap-2 shrink-0 tabular-nums text-xs">
              <span className="font-semibold text-light-on-surface dark:text-white">
                {fmtNum(seg.visits)}
              </span>
              <span className="text-light-on-surface-variant dark:text-[#9EB5AA]">
                ({seg.sharePct}%)
              </span>
              <span className="px-1.5 py-0.5 rounded-full bg-[#10B981]/12 text-[#047857] dark:text-[#6EE7B7] font-semibold">
                {fmtPct(seg.copyRatePct)}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


// ============================================================================
// 6. PostHog-Style Conversion Funnel (Visited → Engaged → Link Action → Copy)
// ============================================================================
export function ConversionFunnelChart({
  uniqueVisitors,
  uniqueEngaged,
  uniqueAnyLinkActors,
  uniqueCopiers,
  uniqueClickers,
  engagedDwellCount,
  engagedScrollCount,
}: {
  uniqueVisitors: number;
  uniqueEngaged: number;
  uniqueAnyLinkActors: number;
  uniqueCopiers: number;
  uniqueClickers: number;
  engagedDwellCount: number;
  engagedScrollCount: number;
}) {
  const steps = [
    {
      label: "1. Truy cập Shop",
      sub: "Khách duy nhất vào trang",
      count: uniqueVisitors,
      color: "from-[#2563EB] to-[#3B82F6]",
      textClass: "text-[#2563EB] dark:text-[#60A5FA]",
      badgeClass:
        "bg-[#2563EB]/12 dark:bg-[#3B82F6]/20 text-[#2563EB] dark:text-[#60A5FA]",
    },
    {
      label: "2. Tương tác (Engaged)",
      sub: `Ở lại ≥5s (${fmtNum(engagedDwellCount)}) · Cuộn trang (${fmtNum(engagedScrollCount)})`,
      count: uniqueEngaged,
      color: "from-[#0891B2] to-[#06B6D4]",
      textClass: "text-[#0891B2] dark:text-[#22D3EE]",
      badgeClass:
        "bg-[#0891B2]/12 dark:bg-[#06B6D4]/20 text-[#0891B2] dark:text-[#22D3EE]",
    },
    {
      label: "3. Tương tác Link (Copy / Click)",
      sub: `Click mở trực tiếp: ${fmtNum(uniqueClickers)} khách`,
      count: uniqueAnyLinkActors,
      color: "from-[#EA580C] to-[#F59E0B]",
      textClass: "text-[#EA580C] dark:text-[#FB923C]",
      badgeClass:
        "bg-[#EA580C]/12 dark:bg-[#F97316]/20 text-[#EA580C] dark:text-[#FB923C]",
    },
    {
      label: "4. Thực hiện Copy Link",
      sub: "Chuyển đổi mục tiêu chính",
      count: uniqueCopiers,
      color: "from-[#059669] to-[#10B981]",
      textClass: "text-[#16A34A] dark:text-[#34D399]",
      badgeClass:
        "bg-[#10B981]/14 dark:bg-[#10B981]/20 text-[#16A34A] dark:text-[#34D399]",
    },
  ];

  const topCount = Math.max(1, uniqueVisitors);

  if (uniqueVisitors === 0) {
    return (
      <div className="py-8 flex flex-col items-center justify-center gap-1.5 text-center text-body-sm text-light-on-surface-variant dark:text-[#9EB5AA]">
        <Filter className="w-6 h-6 opacity-45" />
        <p>Chưa có dữ liệu phễu chuyển đổi trong kỳ này.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {steps.map((step, idx) => {
        const ofTotalPct =
          Math.round((Math.min(step.count, topCount) / topCount) * 1000) / 10;
        const prevCount = idx > 0 ? steps[idx - 1].count : step.count;
        const stepConvPct =
          idx > 0 && prevCount > 0
            ? Math.round((step.count / prevCount) * 1000) / 10
            : 100;
        const barWidth = Math.max(step.count > 0 ? 4 : 0, Math.min(100, ofTotalPct));

        return (
          <div key={step.label} className="flex flex-col gap-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-body-sm">
              <div className="min-w-0">
                <div className="font-semibold text-light-on-surface dark:text-white truncate">
                  {step.label}
                </div>
                <div className="text-[11px] text-light-on-surface-variant dark:text-[#9EB5AA] truncate">
                  {step.sub}
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0 tabular-nums">
                <span className={`font-headline text-base font-bold ${step.textClass}`}>
                  {fmtNum(step.count)}
                </span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${step.badgeClass}`}
                >
                  {fmtPct(ofTotalPct)}
                </span>
                {idx > 0 && (
                  <span
                    title="Tỷ lệ chuyển đổi so với bước ngay trước đó"
                    className="text-[11px] text-light-on-surface-variant dark:text-[#9EB5AA] hidden sm:inline"
                  >
                    ({fmtPct(stepConvPct)} từ bước {idx})
                  </span>
                )}
              </div>
            </div>
            <div className="h-2.5 w-full rounded-full bg-light-surface-container dark:bg-white/[0.08] overflow-hidden">
              <div
                className={`h-full rounded-full bg-gradient-to-r ${step.color} transition-all duration-500`}
                style={{ width: `${barWidth}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ============================================================================
// 7. 24-Hour Peak Traffic Chart (GMT+7)
// ============================================================================
export function PeakHoursChart({
  data,
}: {
  data: HourlyTrafficPoint[];
}) {
  const [hoveredHour, setHoveredHour] = useState<number | null>(null);

  const maxVisits = useMemo(
    () => Math.max(1, ...data.map((d) => d.visits)),
    [data],
  );
  const peakPoint = useMemo(() => {
    if (data.length === 0) return null;
    return data.reduce((best, cur) => (cur.visits > best.visits ? cur : best), data[0]);
  }, [data]);

  const activePoint =
    hoveredHour !== null
      ? data.find((d) => d.hour === hoveredHour) || peakPoint
      : peakPoint;

  const totalVisits = data.reduce((s, d) => s + d.visits, 0);

  if (totalVisits === 0) {
    return (
      <div className="py-8 flex flex-col items-center justify-center gap-1.5 text-center text-body-sm text-light-on-surface-variant dark:text-[#9EB5AA]">
        <Clock className="w-6 h-6 opacity-45" />
        <p>Chưa có dữ liệu phân bổ theo khung giờ.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {activePoint && (
        <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl bg-light-surface-container/65 dark:bg-white/[0.05] border border-light-outline-variant/30 dark:border-white/[0.08] text-xs">
          <div className="flex items-center gap-2">
            <span className="font-mono font-bold text-light-on-surface dark:text-white">
              {String(activePoint.hour).padStart(2, "0")}:00 –{" "}
              {String(activePoint.hour).padStart(2, "0")}:59
            </span>
            {peakPoint && activePoint.hour === peakPoint.hour && (
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#10B981]/15 text-[#047857] dark:text-[#6EE7B7]">
                Giờ cao điểm
              </span>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-3 tabular-nums">
            <span className="text-[#7C3AED] dark:text-[#A78BFA] font-semibold">
              Views: {fmtNum(activePoint.visits)}
            </span>
            <span className="text-[#2563EB] dark:text-[#60A5FA] font-semibold">
              Visitors: {fmtNum(activePoint.uniqueVisitors)}
            </span>
            <span className="text-[#0891B2] dark:text-[#22D3EE] font-semibold">
              Engaged: {fmtNum(activePoint.engagedVisitors)}
            </span>
            <span className="text-[#EA580C] dark:text-[#FB923C] font-semibold">
              Copy/Click: {fmtNum(activePoint.linkCopies + activePoint.linkClicks)}
            </span>
          </div>
        </div>
      )}

      <div
        className="w-full overflow-x-auto"
        onMouseLeave={() => setHoveredHour(null)}
      >
        <div className="min-w-[360px] flex flex-col">
          {/* Uniform-baseline 24-hour bars */}
          <div className="grid grid-cols-[repeat(24,minmax(0,1fr))] gap-1 items-end h-28 pt-2 border-b border-light-outline-variant/35 dark:border-white/[0.10]">
            {data.map((d) => {
              const pct =
                d.visits > 0
                  ? Math.max(8, Math.round((d.visits / maxVisits) * 100))
                  : 4;
              const isPeak =
                peakPoint && d.hour === peakPoint.hour && d.visits > 0;
              const isActive = activePoint?.hour === d.hour;
              const hasActions = d.linkCopies + d.linkClicks > 0;
              return (
                <button
                  key={d.hour}
                  type="button"
                  onMouseEnter={() => setHoveredHour(d.hour)}
                  onClick={() => setHoveredHour(d.hour)}
                  className="group h-full flex items-end justify-center cursor-pointer focus:outline-none"
                  title={`${String(d.hour).padStart(2, "0")}:00 — ${d.visits} views, ${d.uniqueVisitors} visitors`}
                >
                  <div
                    className={`w-full max-w-[14px] rounded-t-md transition-all ${
                      isPeak
                        ? "bg-gradient-to-t from-[#059669] to-[#34D399]"
                        : hasActions
                          ? "bg-gradient-to-t from-[#EA580C] to-[#FBBF24]"
                          : d.visits > 0
                            ? isActive
                              ? "bg-[#2563EB] dark:bg-[#60A5FA]"
                              : "bg-[#3B82F6]/65 dark:bg-[#3B82F6]/55 group-hover:bg-[#2563EB]"
                            : "bg-light-surface-container dark:bg-white/[0.06]"
                    }`}
                    style={{ height: `${pct}%` }}
                  />
                </button>
              );
            })}
          </div>

          {/* Dedicated aligned X-axis label row below baseline */}
          <div className="grid grid-cols-[repeat(24,minmax(0,1fr))] gap-1 pt-1.5">
            {data.map((d) => {
              const isActive = activePoint?.hour === d.hour;
              const showLabel = d.hour % 3 === 0 || d.hour === 23;
              return (
                <span
                  key={`lbl-${d.hour}`}
                  className={`h-4 leading-4 text-center text-[9px] font-mono tabular-nums select-none ${
                    isActive
                      ? "text-light-on-surface dark:text-white font-bold"
                      : "text-light-on-surface-variant/80 dark:text-[#8DA599]"
                  }`}
                >
                  {showLabel ? `${d.hour}h` : "\u00A0"}
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 8. Core Web Vitals Panel (LCP, FCP, INP, CLS + Per-Page Table)
// ============================================================================
function getVitalRating(
  metric: "lcp" | "fcp" | "inp" | "cls",
  value: number | null,
): { label: string; colorClass: string; badgeClass: string } {
  if (value === null) {
    return {
      label: "Chưa có",
      colorClass: "text-light-on-surface-variant dark:text-[#9EB5AA]",
      badgeClass:
        "bg-light-surface-container dark:bg-white/[0.08] text-light-on-surface-variant dark:text-[#9EB5AA]",
    };
  }
  const thresholds = {
    lcp: [2500, 4000],
    fcp: [1800, 3000],
    inp: [200, 500],
    cls: [0.1, 0.25],
  }[metric];

  if (value <= thresholds[0]) {
    return {
      label: "Tốt",
      colorClass: "text-[#16A34A] dark:text-[#34D399]",
      badgeClass:
        "bg-[#10B981]/14 dark:bg-[#10B981]/20 text-[#047857] dark:text-[#6EE7B7]",
    };
  }
  if (value <= thresholds[1]) {
    return {
      label: "Cần tối ưu",
      colorClass: "text-[#D97706] dark:text-[#FBBF24]",
      badgeClass:
        "bg-amber-500/14 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300",
    };
  }
  return {
    label: "Chậm / Kém",
    colorClass: "text-rose-600 dark:text-rose-400",
    badgeClass:
      "bg-rose-500/14 dark:bg-rose-500/20 text-rose-600 dark:text-rose-300",
  };
}

function fmtVitalVal(metric: "lcp" | "fcp" | "inp" | "cls", val: number | null): string {
  if (val === null) return "--";
  if (metric === "cls") return val.toFixed(3);
  if (val >= 1000 && (metric === "lcp" || metric === "fcp")) {
    return `${(val / 1000).toFixed(2)}s`;
  }
  return `${Math.round(val)}ms`;
}

function VitalMetricCard({
  code,
  name,
  targetHint,
  metric,
  score,
}: {
  code: string;
  name: string;
  targetHint: string;
  metric: "lcp" | "fcp" | "inp" | "cls";
  score: WebVitalMetricScore;
}) {
  const rating = getVitalRating(metric, score.p75);
  const total = score.good + score.needsImprovement + score.poor;
  const goodPct = total > 0 ? Math.round((score.good / total) * 100) : 0;
  const warnPct = total > 0 ? Math.round((score.needsImprovement / total) * 100) : 0;
  const poorPct = total > 0 ? Math.max(0, 100 - goodPct - warnPct) : 0;

  return (
    <div className="p-4 rounded-2xl bg-light-surface-container/65 dark:bg-white/[0.04] border border-light-outline-variant/35 dark:border-white/[0.08] flex flex-col gap-2.5">
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="flex items-center gap-1.5">
            <span className="font-mono text-xs font-bold text-light-on-surface dark:text-white">
              {code}
            </span>
            <span className="text-[11px] text-light-on-surface-variant dark:text-[#9EB5AA]">
              p75
            </span>
          </div>
          <div className="text-[11px] text-light-on-surface-variant dark:text-[#9EB5AA]">
            {name}
          </div>
        </div>
        <span
          className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${rating.badgeClass}`}
        >
          {rating.label}
        </span>
      </div>

      <div className={`font-headline text-2xl font-bold tabular-nums ${rating.colorClass}`}>
        {fmtVitalVal(metric, score.p75)}
      </div>

      <div className="flex flex-col gap-1">
        <div className="h-2 w-full rounded-full bg-light-surface-container dark:bg-white/[0.08] overflow-hidden flex">
          {total > 0 && (
            <>
              <div style={{ width: `${goodPct}%` }} className="bg-[#10B981]" />
              <div style={{ width: `${warnPct}%` }} className="bg-[#F59E0B]" />
              <div style={{ width: `${poorPct}%` }} className="bg-rose-500" />
            </>
          )}
        </div>
        <div className="flex items-center justify-between text-[10px] text-light-on-surface-variant dark:text-[#9EB5AA] tabular-nums">
          <span>Ngưỡng tốt: {targetHint}</span>
          <span>{total > 0 ? `${goodPct}% tốt (${total})` : "0 mẫu"}</span>
        </div>
      </div>
    </div>
  );
}

export function WebVitalsPanel({
  webVitals,
}: {
  webVitals: WebVitalsSummary;
}) {
  if (webVitals.samples === 0) {
    return (
      <div className="py-8 flex flex-col items-center justify-center gap-2 text-center text-body-sm text-light-on-surface-variant dark:text-[#9EB5AA]">
        <Gauge className="w-6 h-6 opacity-45" />
        <p>Chưa có dữ liệu $web_vitals trong khoảng thời gian đã chọn.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <VitalMetricCard
          code="LCP"
          name="Largest Contentful Paint"
          targetHint="≤ 2.5s"
          metric="lcp"
          score={webVitals.lcp}
        />
        <VitalMetricCard
          code="FCP"
          name="First Contentful Paint"
          targetHint="≤ 1.8s"
          metric="fcp"
          score={webVitals.fcp}
        />
        <VitalMetricCard
          code="INP"
          name="Interaction to Next Paint"
          targetHint="≤ 200ms"
          metric="inp"
          score={webVitals.inp}
        />
        <VitalMetricCard
          code="CLS"
          name="Cumulative Layout Shift"
          targetHint="≤ 0.10"
          metric="cls"
          score={webVitals.cls}
        />
      </div>

      {webVitals.byPath.length > 0 && (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-body-sm">
            <thead>
              <tr className="border-b border-light-outline-variant/40 dark:border-white/[0.10] text-label-sm text-light-on-surface-variant dark:text-[#9EB5AA]">
                <th className="py-2 pr-3">Đường dẫn trang</th>
                <th className="py-2 px-3 text-right">Mẫu đo</th>
                <th className="py-2 px-3 text-right">LCP (p75)</th>
                <th className="py-2 px-3 text-right">FCP (p75)</th>
                <th className="py-2 px-3 text-right">INP (p75)</th>
                <th className="py-2 pl-3 text-right">CLS (p75)</th>
              </tr>
            </thead>
            <tbody>
              {webVitals.byPath.map((row) => {
                const lcpR = getVitalRating("lcp", row.lcpP75);
                const fcpR = getVitalRating("fcp", row.fcpP75);
                const inpR = getVitalRating("inp", row.inpP75);
                const clsR = getVitalRating("cls", row.clsP75);
                return (
                  <tr
                    key={row.path}
                    className="border-b border-light-outline-variant/25 dark:border-white/[0.06] last:border-0"
                  >
                    <td className="py-2 pr-3 font-mono text-xs font-semibold text-light-on-surface dark:text-white">
                      {row.path}
                    </td>
                    <td className="py-2 px-3 text-right tabular-nums text-light-on-surface-variant dark:text-[#9EB5AA]">
                      {fmtNum(row.samples)}
                    </td>
                    <td className={`py-2 px-3 text-right tabular-nums font-semibold ${lcpR.colorClass}`}>
                      {fmtVitalVal("lcp", row.lcpP75)}
                    </td>
                    <td className={`py-2 px-3 text-right tabular-nums font-semibold ${fcpR.colorClass}`}>
                      {fmtVitalVal("fcp", row.fcpP75)}
                    </td>
                    <td className={`py-2 px-3 text-right tabular-nums font-semibold ${inpR.colorClass}`}>
                      {fmtVitalVal("inp", row.inpP75)}
                    </td>
                    <td className={`py-2 pl-3 text-right tabular-nums font-semibold ${clsR.colorClass}`}>
                      {fmtVitalVal("cls", row.clsP75)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 9. Retention & New vs Returning Cohort Matrix
// ============================================================================
export function RetentionCohortPanel({
  retention,
}: {
  retention: RetentionSummary;
}) {
  const total = retention.newVisitors + retention.returningVisitors;
  const maxDay = useMemo(() => {
    let m = 0;
    for (const c of retention.cohorts) {
      for (const d of c.days) {
        if (d.day > m) m = d.day;
      }
    }
    return Math.max(2, Math.min(7, m));
  }, [retention.cohorts]);

  const dayColumns = Array.from({ length: maxDay + 1 }, (_, i) => i);

  if (total === 0 && retention.cohorts.length === 0) {
    return (
      <div className="py-8 flex flex-col items-center justify-center gap-1.5 text-center text-body-sm text-light-on-surface-variant dark:text-[#9EB5AA]">
        <Repeat className="w-6 h-6 opacity-45" />
        <p>Chưa có đủ dữ liệu quay lại (Retention) trong khoảng này.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3.5">
      {/* New vs Returning Bar */}
      <div className="grid grid-cols-3 gap-2.5 text-body-sm">
        <div className="p-3 rounded-xl bg-light-surface-container/70 dark:bg-white/[0.05]">
          <div className="text-[11px] text-light-on-surface-variant dark:text-[#9EB5AA]">
            Khách mới (1 phiên)
          </div>
          <div className="font-headline text-xl font-bold text-[#2563EB] dark:text-[#60A5FA] tabular-nums mt-0.5">
            {fmtNum(retention.newVisitors)}
          </div>
        </div>
        <div className="p-3 rounded-xl bg-light-surface-container/70 dark:bg-white/[0.05]">
          <div className="text-[11px] text-light-on-surface-variant dark:text-[#9EB5AA]">
            Khách quay lại (≥2 phiên)
          </div>
          <div className="font-headline text-xl font-bold text-[#16A34A] dark:text-[#34D399] tabular-nums mt-0.5">
            {fmtNum(retention.returningVisitors)}
          </div>
        </div>
        <div className="p-3 rounded-xl bg-[#10B981]/[0.08] dark:bg-[#10B981]/[0.13] border border-[#10B981]/25">
          <div className="text-[11px] text-[#047857] dark:text-[#6EE7B7] font-medium">
            Tỷ lệ quay lại
          </div>
          <div className="font-headline text-xl font-bold text-[#16A34A] dark:text-[#34D399] tabular-nums mt-0.5">
            {fmtPct(retention.returningRatePct)}
          </div>
        </div>
      </div>

      {/* Daily Cohort Matrix */}
      {retention.cohorts.length > 0 && (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-light-outline-variant/40 dark:border-white/[0.10] text-light-on-surface-variant dark:text-[#9EB5AA]">
                <th className="py-2 pr-2 font-medium">Ngày đầu</th>
                <th className="py-2 px-2 text-right font-medium">Users</th>
                {dayColumns.map((d) => (
                  <th key={d} className="py-2 px-1.5 text-center font-mono font-medium">
                    D{d}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {retention.cohorts.map((c) => {
                const byDay = new Map(c.days.map((x) => [x.day, x]));
                return (
                  <tr
                    key={c.cohortDay}
                    className="border-b border-light-outline-variant/20 dark:border-white/[0.05] last:border-0"
                  >
                    <td className="py-1.5 pr-2 font-mono text-light-on-surface dark:text-white whitespace-nowrap">
                      {c.cohortDay.slice(5)}
                    </td>
                    <td className="py-1.5 px-2 text-right font-semibold tabular-nums text-[#2563EB] dark:text-[#60A5FA]">
                      {fmtNum(c.size)}
                    </td>
                    {dayColumns.map((d) => {
                      const cell = byDay.get(d);
                      if (!cell) {
                        return (
                          <td
                            key={d}
                            className="py-1.5 px-1 text-center text-light-on-surface-variant/35 dark:text-white/15"
                          >
                            ·
                          </td>
                        );
                      }
                      const alpha = Math.max(0.12, Math.min(0.85, cell.pct / 100));
                      return (
                        <td key={d} className="py-1 px-1 text-center">
                          <span
                            className="inline-flex items-center justify-center min-w-[42px] px-1.5 py-0.5 rounded-md font-mono font-semibold tabular-nums text-[11px] text-[#052E20] dark:text-white"
                            style={{
                              backgroundColor: `rgba(16, 185, 129, ${alpha})`,
                            }}
                            title={`Ngày +${d}: ${cell.users} / ${c.size} khách (${cell.pct}%)`}
                          >
                            {Math.round(cell.pct)}%
                          </span>
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}


// ============================================================================
// 10. Shop Efficiency Score Badge + Clip-Free Breakdown Popover
// ============================================================================
const CONFIDENCE_LABELS: Record<
  ShopStatRow["efficiency"]["confidence"],
  { label: string; toneClass: string }
> = {
  high: {
    label: "Tin cậy cao (≥30 khách)",
    toneClass: "text-[#047857] dark:text-[#6EE7B7]",
  },
  medium: {
    label: "Trung bình (10–29 khách)",
    toneClass: "text-[#0284C7] dark:text-[#38BDF8]",
  },
  low: {
    label: "Ít mẫu (<10 khách · đã làm mịn)",
    toneClass: "text-amber-600 dark:text-amber-300",
  },
};

function getEfficiencyStyle(
  grade: ShopStatRow["efficiency"]["grade"],
  confidence: ShopStatRow["efficiency"]["confidence"],
): { pillClass: string; barClass: string; gradeLabel: string } {
  if (confidence === "low") {
    return {
      pillClass:
        "bg-light-surface-container dark:bg-white/[0.08] text-light-on-surface-variant dark:text-[#A4B9AE] border border-dashed border-light-outline-variant/80 dark:border-white/[0.16]",
      barClass: "bg-amber-400/75",
      gradeLabel: "Ít mẫu",
    };
  }
  if (grade === "A") {
    return {
      pillClass:
        "bg-[#10B981]/15 dark:bg-[#10B981]/22 text-[#047857] dark:text-[#6EE7B7] border border-[#10B981]/30",
      barClass: "bg-gradient-to-r from-[#059669] to-[#34D399]",
      gradeLabel: "Xuất sắc",
    };
  }
  if (grade === "B") {
    return {
      pillClass:
        "bg-[#2563EB]/12 dark:bg-[#3B82F6]/20 text-[#2563EB] dark:text-[#60A5FA] border border-[#2563EB]/25",
      barClass: "bg-gradient-to-r from-[#2563EB] to-[#06B6D4]",
      gradeLabel: "Tốt",
    };
  }
  if (grade === "C") {
    return {
      pillClass:
        "bg-amber-500/14 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300 border border-amber-500/25",
      barClass: "bg-gradient-to-r from-[#D97706] to-[#FBBF24]",
      gradeLabel: "Trung bình",
    };
  }
  return {
    pillClass:
      "bg-rose-500/12 dark:bg-rose-500/18 text-rose-600 dark:text-rose-300 border border-rose-500/25",
    barClass: "bg-rose-500",
    gradeLabel: "Cần tối ưu",
  };
}

export function ShopEfficiencyBadge({ shop }: { shop: ShopStatRow }) {
  const { efficiency } = shop;
  const style = getEfficiencyStyle(efficiency.grade, efficiency.confidence);
  const confMeta = CONFIDENCE_LABELS[efficiency.confidence];

  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const [popoverPos, setPopoverPos] = useState<{
    top: number;
    left: number;
    placement: "top" | "bottom";
  } | null>(null);

  const openPopover = () => {
    const el = triggerRef.current;
    if (!el || typeof window === "undefined") return;
    const rect = el.getBoundingClientRect();
    const popoverW = 280;
    const popoverH = 228;
    const spaceAbove = rect.top;
    const placement: "top" | "bottom" =
      spaceAbove > popoverH + 16 ? "top" : "bottom";
    const left = Math.max(
      12,
      Math.min(
        window.innerWidth - popoverW - 12,
        rect.right - popoverW,
      ),
    );
    const top =
      placement === "top" ? rect.top - popoverH - 8 : rect.bottom + 8;
    setPopoverPos({ top, left, placement });
  };

  const closePopover = () => setPopoverPos(null);

  useEffect(() => {
    if (!popoverPos) return;
    const close = () => setPopoverPos(null);
    window.addEventListener("scroll", close, true);
    window.addEventListener("resize", close);
    return () => {
      window.removeEventListener("scroll", close, true);
      window.removeEventListener("resize", close);
    };
  }, [popoverPos]);

  return (
    <div className="inline-flex flex-col items-end gap-0.5">
      <button
        ref={triggerRef}
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          if (popoverPos) {
            closePopover();
          } else {
            openPopover();
          }
        }}
        onMouseEnter={openPopover}
        onMouseLeave={closePopover}
        onFocus={openPopover}
        onBlur={closePopover}
        aria-label={`Điểm hiệu quả ${efficiency.score}/100 (Hạng ${efficiency.grade}) — ${confMeta.label}`}
        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold tabular-nums cursor-help transition-transform hover:scale-[1.03] ${style.pillClass}`}
      >
        <span>{efficiency.score}</span>
        <span className="text-[10px] opacity-80 font-semibold">
          {efficiency.confidence === "low" ? "Ít mẫu" : efficiency.grade}
        </span>
      </button>

      <div className="w-16 h-1 rounded-full bg-light-surface-container dark:bg-white/[0.08] overflow-hidden">
        <div
          className={`h-full rounded-full ${style.barClass}`}
          style={{ width: `${Math.max(efficiency.score > 0 ? 6 : 0, efficiency.score)}%` }}
        />
      </div>

      {popoverPos && (
        <div
          role="tooltip"
          style={{
            position: "fixed",
            top: `${popoverPos.top}px`,
            left: `${popoverPos.left}px`,
            width: "280px",
          }}
          className="z-[80] pointer-events-none rounded-2xl p-3.5 bg-white/97 dark:bg-[#0F1B17]/97 border border-light-outline-variant/65 dark:border-white/[0.15] shadow-2xl text-left flex flex-col gap-2"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <div className="text-xs font-bold text-light-on-surface dark:text-white truncate">
                Shop Efficiency Score
              </div>
              <div className={`text-[10px] font-semibold ${confMeta.toneClass}`}>
                {confMeta.label}
              </div>
            </div>
            <div className="text-right shrink-0">
              <span className="font-headline text-lg font-bold text-light-on-surface dark:text-white tabular-nums">
                {efficiency.score}
              </span>
              <span className="text-[10px] text-light-on-surface-variant dark:text-[#9EB5AA]">
                /100
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-1.5 text-[11px] pt-1 border-t border-light-outline-variant/25 dark:border-white/[0.08] tabular-nums">
            <div className="flex items-center justify-between">
              <span className="text-light-on-surface-variant dark:text-[#9EB5AA]">
                Copy Rate ({fmtPct(shop.copyRatePct)} / mục tiêu{" "}
                {SHOP_EFFICIENCY_CONFIG.copyTargetPct}%)
              </span>
              <span className="font-bold text-[#16A34A] dark:text-[#34D399]">
                +{efficiency.copyPoints}/{SHOP_EFFICIENCY_CONFIG.copyWeight}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-light-on-surface-variant dark:text-[#9EB5AA]">
                Engaged ({fmtPct(shop.engagedRatePct)})
              </span>
              <span className="font-bold text-[#0891B2] dark:text-[#22D3EE]">
                +{efficiency.engagedPoints}/{SHOP_EFFICIENCY_CONFIG.engagedWeight}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-light-on-surface-variant dark:text-[#9EB5AA]">
                Click Rate ({fmtPct(shop.clickRatePct)} / mục tiêu{" "}
                {SHOP_EFFICIENCY_CONFIG.clickTargetPct}%)
              </span>
              <span className="font-bold text-[#EA580C] dark:text-[#FB923C]">
                +{efficiency.clickPoints}/{SHOP_EFFICIENCY_CONFIG.clickWeight}
              </span>
            </div>
          </div>

          <div className="pt-1.5 border-t border-light-outline-variant/25 dark:border-white/[0.08] flex items-center justify-between text-[10px] text-light-on-surface-variant dark:text-[#9EB5AA] tabular-nums">
            <span>
              Điểm thô: <strong className="text-light-on-surface dark:text-white">{efficiency.rawScore}</strong>
            </span>
            <span>
              Bayesian (n={fmtNum(shop.uniqueVisitors)}, m={SHOP_EFFICIENCY_CONFIG.priorVisitors}, μ={efficiency.priorScore})
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 11. Link Impression Analytics (View-to-Copy, View-to-Click, Position Reach)
// ============================================================================
export function LinkImpressionPanel({
  links,
  positionStats,
  totalImpressions,
  viewToCopyRatePct,
  viewToClickRatePct,
}: {
  links: LinkStatRow[];
  positionStats: PositionStatRow[];
  totalImpressions: number;
  viewToCopyRatePct: number | null;
  viewToClickRatePct: number | null;
}) {
  const impressedLinks = useMemo(
    () => links.filter((l) => l.impressions > 0),
    [links],
  );

  const rankedByViewToCopy = useMemo(() => {
    const list = [...impressedLinks];
    list.sort((a, b) => {
      const rateA = a.viewToCopyRatePct ?? -1;
      const rateB = b.viewToCopyRatePct ?? -1;
      if (rateB !== rateA) return rateB - rateA;
      return b.impressions - a.impressions;
    });
    return list.slice(0, 6);
  }, [impressedLinks]);

  const topCard = useMemo(() => {
    if (impressedLinks.length === 0) return null;
    const reliable = impressedLinks.filter((l) => l.impressions >= 5);
    const pool = reliable.length > 0 ? reliable : impressedLinks;
    return pool.reduce((best, cur) => {
      const curRate = cur.viewToCopyRatePct ?? -1;
      const bestRate = best.viewToCopyRatePct ?? -1;
      if (curRate !== bestRate) return curRate > bestRate ? cur : best;
      return cur.impressions > best.impressions ? cur : best;
    }, pool[0]);
  }, [impressedLinks]);

  // Dynamic comparison insight (like Shop B vs Shop A when a higher-efficiency card has fewer impressions)
  const comparisonInsight = useMemo(() => {
    if (impressedLinks.length < 2 || !topCard || !topCard.viewToCopyRatePct) {
      return null;
    }
    const mostExposed = impressedLinks.reduce(
      (best, cur) => (cur.impressions > best.impressions ? cur : best),
      impressedLinks[0],
    );
    if (
      mostExposed.linkUrl === topCard.linkUrl &&
      mostExposed.shopDomain === topCard.shopDomain
    ) {
      return null;
    }
    const baseRate = mostExposed.viewToCopyRatePct ?? 0;
    if (baseRate <= 0 || topCard.viewToCopyRatePct <= baseRate * 1.25) {
      return null;
    }
    const ratio = (topCard.viewToCopyRatePct / baseRate).toFixed(1);
    return `${topCard.linkTitle}${topCard.position > 0 ? ` (#${topCard.position})` : ""} có hiệu quả View-to-Copy cao gấp ${ratio}× ${mostExposed.linkTitle}${mostExposed.position > 0 ? ` (#${mostExposed.position})` : ""} (${fmtPct(topCard.viewToCopyRatePct)} vs ${fmtPct(baseRate)}) dù lượt hiển thị thấp hơn.`;
  }, [impressedLinks, topCard]);

  if (totalImpressions <= 0) {
    return (
      <div className="p-4 rounded-xl bg-light-surface-container/60 dark:bg-white/[0.04] border border-dashed border-light-outline-variant/60 dark:border-white/[0.12] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-body-sm">
        <div className="flex items-start gap-2.5">
          <Eye className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
          <div className="text-light-on-surface-variant dark:text-[#9EB5AA]">
            <p className="font-semibold text-light-on-surface dark:text-white">
              Đang chờ dữ liệu <code className="font-mono text-xs">store_impression</code> trong khoảng thời gian này
            </p>
            <p className="text-xs mt-0.5">
              Hệ thống đã kích hoạt <code className="font-mono">IntersectionObserver</code> (ghi nhận khi ≥50% thẻ cửa hàng hiển thị tối thiểu 600ms). Số liệu View-to-Copy, View-to-Click, tỷ lệ khách cuộn đến từng shop và hiệu quả vị trí sẽ tự động xuất hiện ngay khi có lượt truy cập mới.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const maxCardRate = Math.max(
    1,
    ...rankedByViewToCopy.map((l) => l.viewToCopyRatePct ?? 0),
  );
  const avgRate = viewToCopyRatePct ?? 0;

  return (
    <div className="flex flex-col gap-4">
      {/* 4 Compact Summary KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
        <div className="p-3 rounded-xl bg-light-surface-container/65 dark:bg-white/[0.04] border border-light-outline-variant/30 dark:border-white/[0.08]">
          <div className="text-[11px] text-light-on-surface-variant dark:text-[#9EB5AA]">
            Tổng Impressions thẻ
          </div>
          <div className="font-headline text-xl font-bold text-[#2563EB] dark:text-[#60A5FA] tabular-nums mt-0.5">
            {fmtNum(totalImpressions)}
          </div>
        </div>

        <div className="p-3 rounded-xl bg-[#10B981]/[0.08] dark:bg-[#10B981]/[0.13] border border-[#10B981]/25">
          <div className="text-[11px] text-[#047857] dark:text-[#6EE7B7] font-medium">
            View-to-Copy Rate
          </div>
          <div className="font-headline text-xl font-bold text-[#16A34A] dark:text-[#34D399] tabular-nums mt-0.5">
            {viewToCopyRatePct !== null ? fmtPct(viewToCopyRatePct) : "--"}
          </div>
        </div>

        <div className="p-3 rounded-xl bg-light-surface-container/65 dark:bg-white/[0.04] border border-light-outline-variant/30 dark:border-white/[0.08]">
          <div className="text-[11px] text-light-on-surface-variant dark:text-[#9EB5AA]">
            View-to-Click Rate
          </div>
          <div className="font-headline text-xl font-bold text-[#7C3AED] dark:text-[#A78BFA] tabular-nums mt-0.5">
            {viewToClickRatePct !== null ? fmtPct(viewToClickRatePct) : "--"}
          </div>
        </div>

        <div className="p-3 rounded-xl bg-light-surface-container/65 dark:bg-white/[0.04] border border-light-outline-variant/30 dark:border-white/[0.08] min-w-0">
          <div className="flex items-center justify-between gap-1 text-[11px] text-light-on-surface-variant dark:text-[#9EB5AA]">
            <span>Top View → Copy</span>
            {topCard && topCard.position >= 3 && (
              <span className="px-1.5 py-0.5 rounded-full text-[9px] font-bold bg-amber-500/15 text-amber-700 dark:text-amber-300 shrink-0">
                Nên đẩy lên
              </span>
            )}
          </div>
          {topCard ? (
            <div className="mt-0.5 flex items-baseline justify-between gap-1.5 min-w-0">
              <span className="font-semibold text-sm text-light-on-surface dark:text-white truncate">
                {topCard.position > 0 ? `#${topCard.position} ` : ""}
                {topCard.linkTitle}
              </span>
              <span className="font-headline text-base font-bold text-[#16A34A] dark:text-[#34D399] tabular-nums shrink-0">
                {topCard.viewToCopyRatePct !== null
                  ? fmtPct(topCard.viewToCopyRatePct)
                  : "--"}
              </span>
            </div>
          ) : (
            <div className="font-headline text-xl font-bold text-light-on-surface-variant dark:text-[#9EB5AA] mt-0.5">
              --
            </div>
          )}
        </div>
      </div>

      {/* 2-Column Visual Analysis: Position Reach & Effectiveness vs Card View-to-Copy */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Left: Position Effectiveness & Scroll Reach */}
        <div className="p-3.5 rounded-xl bg-light-surface-container/50 dark:bg-white/[0.03] border border-light-outline-variant/30 dark:border-white/[0.07] flex flex-col gap-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <ArrowDownToLine className="w-3.5 h-3.5 text-[#0891B2] dark:text-[#22D3EE]" />
              <h3 className="text-label-sm font-semibold text-light-on-surface dark:text-white">
                Hiệu quả vị trí &amp; Tỷ lệ khách cuộn tới
              </h3>
            </div>
            <span className="text-[11px] text-light-on-surface-variant dark:text-[#9EB5AA]">
              Reach · View→Copy · View→Click
            </span>
          </div>

          {positionStats.length === 0 ? (
            <p className="text-xs text-light-on-surface-variant dark:text-[#9EB5AA] py-4 text-center">
              Chưa có dữ liệu phân bổ vị trí thẻ.
            </p>
          ) : (
            <div className="flex flex-col gap-2">
              {positionStats.slice(0, 8).map((pos) => (
                <div
                  key={pos.position}
                  className="flex flex-col gap-1 py-1 border-b border-light-outline-variant/20 dark:border-white/[0.05] last:border-0"
                >
                  <div className="flex items-center justify-between gap-2 text-xs tabular-nums">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="inline-flex items-center justify-center w-6 h-5 rounded-md bg-[#10B981]/14 text-[#047857] dark:text-[#6EE7B7] font-bold text-[11px] shrink-0">
                        #{pos.position}
                      </span>
                      <span className="text-light-on-surface-variant dark:text-[#9EB5AA] truncate">
                        {fmtNum(pos.impressions)} views · {fmtNum(pos.copyCount)} copy
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span
                        className="text-[11px] font-semibold text-[#0891B2] dark:text-[#22D3EE]"
                        title="Tỷ lệ khách truy cập shop đã cuộn đến vị trí này"
                      >
                        {pos.scrollReachPct !== null
                          ? `${fmtPct(pos.scrollReachPct)} cuộn`
                          : "--"}
                      </span>
                      <span className="px-1.5 py-0.5 rounded-full bg-[#10B981]/14 dark:bg-[#10B981]/20 text-[#16A34A] dark:text-[#34D399] font-bold text-[11px]">
                        {pos.viewToCopyRatePct !== null
                          ? fmtPct(pos.viewToCopyRatePct)
                          : "--"}
                      </span>
                      {pos.viewToClickRatePct !== null && pos.clickCount > 0 && (
                        <span className="px-1.5 py-0.5 rounded-full bg-[#7C3AED]/12 dark:bg-[#8B5CF6]/20 text-[#7C3AED] dark:text-[#A78BFA] font-semibold text-[11px]">
                          {fmtPct(pos.viewToClickRatePct)}
                        </span>
                      )}
                    </div>
                  </div>
                  {/* Scroll reach progress bar */}
                  <div className="h-1.5 w-full rounded-full bg-light-surface-container dark:bg-white/[0.08] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#06B6D4] transition-all"
                      style={{
                        width: `${Math.max(pos.scrollReachPct ? 4 : 0, pos.scrollReachPct ?? 0)}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right: View-to-Copy Comparison Bars by Store Card */}
        <div className="p-3.5 rounded-xl bg-light-surface-container/50 dark:bg-white/[0.03] border border-light-outline-variant/30 dark:border-white/[0.07] flex flex-col gap-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#10B981]" />
              <h3 className="text-label-sm font-semibold text-light-on-surface dark:text-white">
                So sánh View-to-Copy Rate theo thẻ cửa hàng
              </h3>
            </div>
            <span className="text-[11px] text-light-on-surface-variant dark:text-[#9EB5AA]">
              Top {rankedByViewToCopy.length}
            </span>
          </div>

          <div className="flex flex-col gap-2.5">
            {rankedByViewToCopy.map((link, idx) => {
              const rate = link.viewToCopyRatePct ?? 0;
              const barWidth = Math.max(
                rate > 0 ? 6 : 0,
                Math.round((rate / maxCardRate) * 100),
              );
              const isOutperformer = idx === 0 || (avgRate > 0 && rate >= avgRate);
              return (
                <div
                  key={`${link.shopDomain}-${link.linkTitle}-${link.linkUrl}`}
                  className="flex flex-col gap-1"
                >
                  <div className="flex items-center justify-between gap-2 text-xs tabular-nums">
                    <div className="flex items-center gap-1.5 min-w-0">
                      {link.position > 0 && (
                        <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-light-surface-container dark:bg-white/[0.08] text-light-on-surface-variant dark:text-[#B4C7BE] shrink-0">
                          #{link.position}
                        </span>
                      )}
                      <span className="font-semibold text-light-on-surface dark:text-white truncate">
                        {link.linkTitle}
                      </span>
                      <span className="text-[11px] text-light-on-surface-variant dark:text-[#9EB5AA] shrink-0">
                        ({fmtNum(link.copyCount)} / {fmtNum(link.impressions)})
                      </span>
                    </div>
                    <span
                      className={`font-bold shrink-0 ${
                        isOutperformer
                          ? "text-[#16A34A] dark:text-[#34D399]"
                          : "text-light-on-surface-variant dark:text-[#9EB5AA]"
                      }`}
                    >
                      {fmtPct(rate)}
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-light-surface-container dark:bg-white/[0.08] overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${
                        isOutperformer
                          ? "bg-gradient-to-r from-[#059669] to-[#34D399]"
                          : "bg-[#64748B]/70 dark:bg-[#94A3B8]/55"
                      }`}
                      style={{ width: `${barWidth}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {comparisonInsight && (
            <p className="mt-1 pt-2 border-t border-light-outline-variant/25 dark:border-white/[0.08] text-xs text-[#047857] dark:text-[#6EE7B7]">
              {comparisonInsight}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
