import { useState } from "react";
import { CalendarDays, FileText, Users } from "lucide-react";
import { useDailyReport } from "../hooks/useReports";
import StatCard from "./StatCard";

export default function DailyReport() {
  const today = new Date().toISOString().slice(0, 10);
  const [date, setDate] = useState(today);

  const {
    data: report,
    isPending,
    isError,
    error,
  } = useDailyReport(date);

  return (
    <section className="rounded-[15px] border border-line bg-paper p-6">

      {/* Header */}
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-[10px] bg-pale text-violet">
          <CalendarDays size={22} />
        </div>

        <div>
          <h2 className="font-serif text-[26px] text-ink">
            Daily Report
          </h2>

          <p className="text-sm text-muted">
            Explore publishing activity for a specific day.
          </p>
        </div>
      </div>

      {/* Date Filter */}
      <div className="mb-6 flex max-w-[300px] flex-col gap-2">
        <label
          htmlFor="daily-date"
          className="text-sm font-medium"
        >
          Select date
        </label>

        <input
          id="daily-date"
          type="date"
          value={date}
          onChange={(event) => setDate(event.target.value)}
          className="w-full rounded-lg border border-line bg-paper px-3 py-3 text-sm text-ink outline-none focus:border-violet"
        />
      </div>

      {!date && (
        <p className="text-sm text-muted">
          Please select a date.
        </p>
      )}

      {date && isPending && (
        <p className="text-sm text-muted">
          Loading daily report...
        </p>
      )}

      {date && isError && (
        <p role="alert" className="text-sm text-red-600">
          {error.message}
        </p>
      )}

      {date && report && !isError && (
        <div className="flex flex-col gap-6">

          {/* Daily Statistics */}
          <div className="grid gap-4 sm:grid-cols-2">

            <StatCard
              title="Posts Published"
              value={report.totalPosts}
              icon={FileText}
            />

            <StatCard
              title="Active Authors"
              value={report.activeAuthors}
              icon={Users}
            />

          </div>

          {/* Top Categories */}
          <div>
            <h3 className="mb-4 text-lg font-semibold text-ink">
              Top categories
            </h3>

            {report.topCategories.length === 0 ? (
              <p className="text-sm text-muted">
                No publications on this date.
              </p>
            ) : (
              <div className="flex flex-col gap-3">

                {report.topCategories.map((category, index) => (
                  <div
                    key={category.categoryId}
                    className="flex items-center justify-between gap-3 rounded-[10px] bg-bg p-4"
                  >
                    <div className="flex items-center gap-3">

                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-pale text-sm font-bold text-violet">
                        {index + 1}
                      </span>

                      <span className="text-sm font-medium text-ink">
                        {category.categoryName}
                      </span>

                    </div>

                    <span className="whitespace-nowrap text-sm font-semibold text-violet">
                      {category.postCount}{" "}
                      {category.postCount === 1 ? "post" : "posts"}
                    </span>
                  </div>
                ))}

              </div>
            )}
          </div>

        </div>
      )}

    </section>
  );
}