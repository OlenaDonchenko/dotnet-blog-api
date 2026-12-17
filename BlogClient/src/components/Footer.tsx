import { Link } from "react-router-dom";

export default function Footer() {
  const linkClass =
    "text-sm font-semibold text-lavender transition-colors hover:text-white";

  return (
    <footer className="w-full bg-dark">
      <div className="mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-6 px-5 py-7 md:px-[42px]">

        {/* Brand */}
        <div className="flex flex-col gap-3">

          <Link to="/" className="inline-flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white font-serif text-[19px] font-bold text-violet">
              D
            </span>

            <span className="text-[21px] font-bold text-white">
              DevNotes
            </span>
          </Link>

          <p className="text-[13px] text-light">
            © 2026 · Designer Olena Donchenko
          </p>

        </div>

        {/* Footer Navigation */}
        <nav className="flex flex-wrap items-center gap-5">
          <Link to="/" className={linkClass}>
            Home
          </Link>

          <Link to="/users" className={linkClass}>
            Authors
          </Link>

          <Link to="/reports" className={linkClass}>
            Statistics
          </Link>

          <Link to="/posts/new" className={linkClass}>
            New Post
          </Link>
        </nav>

      </div>
    </footer>
  );
}