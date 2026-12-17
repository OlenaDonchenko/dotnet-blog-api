import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, FileText, Users, Layers } from "lucide-react";
import { useReport } from "../hooks/useReports";
import StatCard from "../components/StatCard";
import PublishingChart from "../components/PublishingChart";
import CategoryChart from "../components/CategoryChart";
import DailyReport from "../components/DailyReport";

export default function ReportsPage() {
  const today = new Date().toISOString().slice(0, 10);
  const firstDay = `${today.slice(0, 7)}-01`;

  const [from, setFrom] = useState(firstDay);
  const [to, setTo] = useState(today);

  const [period, setPeriod] = useState({
    from: firstDay,
    to: today,
  });

  const {
    data: report,
    isPending,
    isError,
    error,
  } = useReport(period.from, period.to);

  const invalidRange = !from || !to || from > to;

  const inputClass =
    "w-full rounded-lg border border-line bg-paper px-3 py-3 text-sm text-ink outline-none focus:border-violet";

  return (
    <section className="mx-auto max-w-[1180px] px-5 py-8 md:px-[42px]">

      <Link
        to="/"
        className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-violet hover:underline"
      >
        <ArrowLeft size={18} />
        Back to feed
      </Link>

      <h1 className="font-serif text-[36px] text-ink">
        Blog statistics
      </h1>

      <p className="mb-8 mt-2 text-[15px] text-muted">
        Explore publishing activity and category trends.
      </p>

      {/* Report Filters */}
      <form
        onSubmit={(event) => {
          event.preventDefault();

          if (!invalidRange) {
            setPeriod({ from, to });
          }
        }}
        className="mb-6 rounded-[15px] border border-line bg-paper p-6"
      >
        <h2 className="mb-4 text-lg font-semibold">
          Report period
        </h2>

        <div className="grid items-end gap-4 md:grid-cols-[1fr_1fr_auto]">

          <div className="flex flex-col gap-2">
            <label htmlFor="report-from" className="text-sm font-medium">
              From
            </label>

            <input
              id="report-from"
              type="date"
              value={from}
              onChange={(event) => setFrom(event.target.value)}
              className={inputClass}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="report-to" className="text-sm font-medium">
              To
            </label>

            <input
              id="report-to"
              type="date"
              value={to}
              onChange={(event) => setTo(event.target.value)}
              className={inputClass}
            />
          </div>

          <button
            type="submit"
            disabled={invalidRange}
            className="btn-primary disabled:opacity-50"
          >
            Generate Report
          </button>

        </div>

        {invalidRange && (
          <p className="mt-3 text-sm text-red-600">
            Please select a valid date range.
          </p>
        )}
      </form>

      {/* Report Status */}
      {isPending && (
        <p className="py-6 text-muted">
          Loading statistics...
        </p>
      )}

      {isError && (
        <p role="alert" className="py-6 text-red-600">
          {error.message}
        </p>
      )}

      {/* Statistics */}
      {report && !isError && (
        <div className="flex flex-col gap-6">

          <p className="text-sm text-muted">
            Reporting period: {report.from} — {report.to}
          </p>

          <div className="grid gap-4 sm:grid-cols-3">

            <StatCard
              title="Total Posts"
              value={report.totalPosts}
              icon={FileText}
            />

            <StatCard
              title="Active Authors"
              value={report.activeAuthors}
              icon={Users}
            />

            <StatCard
              title="Categories Used"
              value={report.categoriesUsed}
              icon={Layers}
            />

          </div>

            {/* Charts */}
            <div className="grid gap-6 lg:grid-cols-2">

            <PublishingChart data={report.dailyPosts} />

            <CategoryChart data={report.categoryPosts} />

            </div>
        </div>
      )}
              {/* Daily Report */}
      <div className="mt-8">
        <DailyReport />
      </div>
    </section>
  );
}