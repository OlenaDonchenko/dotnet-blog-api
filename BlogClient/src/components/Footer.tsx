import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="w-full bg-dark">
      <div className="mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-4 px-5 py-[21px] md:px-[42px]">

        {/* Brand */}
        <div className="flex flex-col gap-[3px]">
          <Link
            to="/"
            className="text-[16px] font-bold text-white"
          >
            DevNotes
          </Link>

          <p className="text-[13px] text-light">
            A learning blog about code and design
          </p>
        </div>

        {/* Footer Navigation */}
        <nav className="flex flex-wrap items-center gap-5 text-[14px] font-semibold text-lavender">
          <Link
            to="/"
            className="transition-colors hover:text-white"
          >
            Feed
          </Link>

          <Link
            to="/posts/new"
            className="transition-colors hover:text-white"
          >
            New Post
          </Link>
        </nav>

      </div>
    </footer>
  );
}