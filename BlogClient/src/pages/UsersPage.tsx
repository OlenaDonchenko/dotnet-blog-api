import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, UserPlus } from "lucide-react";
import { useUsers } from "../hooks/useUsers";

export default function UsersPage() {
  const {
    data: users = [],
    isPending,
    isError,
    error,
  } = useUsers();

  return (
    <section className="mx-auto max-w-[1180px] px-5 py-8 md:px-[42px]">

      <Link
        to="/"
        className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-violet hover:underline"
      >
        <ArrowLeft size={18} />
        Back to feed
      </Link>

      {/* Page Header */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-[36px] text-ink">
            Our authors
          </h1>

          <p className="mt-2 text-[15px] text-muted">
            Meet the people behind DevNotes.
          </p>
        </div>

        <Link to="/users/new" className="btn-primary gap-2">
          <UserPlus size={16} />
          Create Profile
        </Link>
      </div>

      {isPending && (
        <p className="text-muted">Loading authors...</p>
      )}

      {isError && (
        <p className="text-red-600">{error.message}</p>
      )}

      {!isPending && !isError && (
        <p className="mb-4 text-sm text-muted">
          Found: {users.length} authors
        </p>
      )}

      {!isPending && !isError && users.length === 0 && (
        <p className="text-muted">No authors found.</p>
      )}

      {/* Authors Grid */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {users.map((user) => {
          const initials = user.name
            .split(" ")
            .filter(Boolean)
            .map((name) => name[0])
            .slice(0, 2)
            .join("")
            .toUpperCase();

          return (
            <article
              key={user.id}
              className="flex flex-col items-center gap-4 rounded-[15px] border border-line bg-paper p-6 text-center transition-shadow hover:shadow-md"
            >
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-pale text-[28px] font-bold text-violet">
                {initials}
              </div>

              <div>
                <h2 className="break-all font-serif text-[26px] text-ink">
                  {user.name}
                </h2>

                <p className="mt-1 text-sm text-muted">
                  DevNotes Author
                </p>
              </div>

              <Link
                to={`/users/${user.id}`}
                className="btn-outline mt-auto gap-2"
              >
                View Profile
                <ArrowRight size={16} />
              </Link>
            </article>
          );
        })}
      </div>

    </section>
  );
}