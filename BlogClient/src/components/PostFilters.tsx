import { useState } from "react";
import { useCategories } from "../hooks/useCategories";
import type { PostFilter } from "../types/post";

interface PostFiltersProps {
  onFilterChange: (filter: PostFilter) => void;
}

export default function PostFilters({
  onFilterChange,
}: PostFiltersProps) {
  const { data: categories = [] } = useCategories();

  const [categoryId, setCategoryId] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [q, setQ] = useState("");

  const isInvalidRange = Boolean(from && to && from > to);

  function handleApply() {
    if (isInvalidRange) return;

    onFilterChange({
      categoryId: categoryId || undefined,
      from: from || undefined,
      to: to || undefined,
      q: q.trim() || undefined,
    });
  }

  function handleReset() {
    setCategoryId("");
    setFrom("");
    setTo("");
    setQ("");

    onFilterChange({});
  }

  return (
    <div className="flex flex-col gap-[10px] rounded-[15px] border border-line bg-paper p-[14px]">
      <h2 className="text-[16px] font-bold text-ink">
        Filters
      </h2>

      {/* Search */}
      <label htmlFor="search" className="text-[13px] font-semibold text-muted">
        Search
      </label>

      <input
        id="search"
        type="search"
        placeholder="Search posts..."
        value={q}
        onChange={(e) => setQ(e.target.value)}
        className="w-full rounded-lg border border-line p-[10px] text-sm outline-none focus:border-violet"
      />

      {/* Categories */}
      <h3 className="text-[13px] font-semibold text-muted">
        Category
      </h3>

      <div className="flex flex-wrap gap-[6px]">
        <button
          type="button"
          onClick={() => setCategoryId("")}
          aria-pressed={!categoryId}
          className={`rounded-full border px-[9px] py-[7px] text-[12px] font-semibold text-violet ${
            !categoryId
              ? "border-[#bda5e8] bg-pale"
              : "border-transparent bg-[#f7f1fc]"
          }`}
        >
          All
        </button>

        {categories.map((category) => (
          <button
            key={category.id}
            type="button"
            onClick={() => setCategoryId(category.id)}
            aria-pressed={categoryId === category.id}
            className={`rounded-full border px-[9px] py-[7px] text-[12px] font-semibold text-violet ${
              categoryId === category.id
                ? "border-[#bda5e8] bg-pale"
                : "border-transparent bg-[#f7f1fc]"
            }`}
          >
            {category.name}
          </button>
        ))}
      </div>

      {/* Date Range */}
      <h3 className="mt-2 text-[13px] font-semibold text-muted">
        Date
      </h3>

      <label htmlFor="from" className="text-sm font-semibold">
        From
      </label>

      <input
        id="from"
        type="date"
        value={from}
        onChange={(e) => setFrom(e.target.value)}
        className="w-full rounded-lg border border-line p-[10px] text-sm text-muted"
      />

      <label htmlFor="to" className="text-sm font-semibold">
        To
      </label>

      <input
        id="to"
        type="date"
        value={to}
        onChange={(e) => setTo(e.target.value)}
        className="w-full rounded-lg border border-line p-[10px] text-sm text-muted"
      />

      {isInvalidRange && (
        <p className="text-xs text-red-600">
          Start date must not be after end date.
        </p>
      )}

      {/* Actions */}
      <div className="mt-2 flex items-center gap-3">
        <button
          type="button"
          onClick={handleApply}
          disabled={isInvalidRange}
          className="rounded-[10px] border border-[#d9c5f5] bg-pale px-[9px] py-[7px] text-xs font-semibold text-violet transition-colors hover:bg-[#decef8] disabled:opacity-50"
        >
          Apply
        </button>

        <button
          type="button"
          onClick={handleReset}
          className="text-xs font-semibold text-violet hover:underline"
        >
          Reset
        </button>
      </div>
    </div>
  );
}