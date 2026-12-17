import type { CategoryReport } from "../types/report";

interface CategoryChartProps {
  data: CategoryReport[];
}

export default function CategoryChart({
  data,
}: CategoryChartProps) {
  const total = data.reduce(
    (sum, item) => sum + item.postCount,
    0
  );

  const sortedData = [...data].sort(
    (a, b) => b.postCount - a.postCount
  );

  return (
    <article className="rounded-[15px] border border-line bg-paper p-6">

      <h2 className="mb-2 font-serif text-[26px] text-ink">
        Posts by category
      </h2>

      <p className="mb-6 text-sm text-muted">
        Distribution of publications across categories.
      </p>

      {data.length === 0 ? (
        <p className="py-8 text-center text-sm text-muted">
          No category data for this period.
        </p>
      ) : (
        <div className="flex flex-col gap-5">

          {sortedData.map((item) => {
            const percentage =
              total > 0
                ? (item.postCount / total) * 100
                : 0;

            return (
              <div
                key={item.categoryId}
                className="flex flex-col gap-2"
              >
                <div className="flex items-center justify-between gap-3">

                  <span className="text-sm font-medium text-ink">
                    {item.categoryName}
                  </span>

                  <span className="whitespace-nowrap text-sm text-muted">
                    {item.postCount} · {percentage.toFixed(0)}%
                  </span>

                </div>

                <div className="h-[10px] overflow-hidden rounded-full bg-pale">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#7134d2] to-[#b98aef] transition-all duration-500"
                    style={{ width: `${percentage}%` }}
                  />
                </div>

              </div>
            );
          })}

        </div>
      )}

    </article>
  );
}