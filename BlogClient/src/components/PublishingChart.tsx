import type { DailyReport } from "../types/report";

interface PublishingChartProps {
  data: DailyReport[];
}

export default function PublishingChart({
  data,
}: PublishingChartProps) {
  const maxCount = Math.max(
    1,
    ...data.map((item) => item.postCount)
  );

  return (
    <article className="rounded-[15px] border border-line bg-paper p-6">

      <h2 className="mb-2 font-serif text-[26px] text-ink">
        Publishing activity
      </h2>

      <p className="mb-6 text-sm text-muted">
        Number of publications by date.
      </p>

      {data.length === 0 ? (
        <p className="py-8 text-center text-sm text-muted">
          No publishing activity for this period.
        </p>
      ) : (
        <div className="overflow-x-auto pb-2">

          <div className="flex min-w-full items-end gap-4 border-b border-line px-2">

            {data.map((item) => (
              <div
                key={item.date}
                className="flex min-w-[65px] flex-1 flex-col items-center"
              >
                <div className="flex h-[200px] w-full flex-col items-center justify-end">

                  <span className="mb-2 text-sm font-semibold text-violet">
                    {item.postCount}
                  </span>

                  <div
                    className="w-full max-w-[65px] rounded-t-lg bg-gradient-to-t from-[#7134d2] to-[#b98aef] transition-all duration-500 hover:opacity-80"
                    style={{
                      height: `${(item.postCount / maxCount) * 170}px`,
                    }}
                    title={`${item.date}: ${item.postCount} posts`}
                  />

                </div>

                <span className="py-3 text-xs text-muted">
                  {new Intl.DateTimeFormat("en-GB", {
                    day: "numeric",
                    month: "short",
                    timeZone: "UTC",
                  }).format(new Date(item.date))}
                </span>
              </div>
            ))}

          </div>
        </div>
      )}

    </article>
  );
}