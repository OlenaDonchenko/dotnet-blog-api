import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="w-full bg-bg">
      <div className="mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-4 px-5 pt-[42px] pb-[24px] md:px-[42px]">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-[7px]">
          <span className="flex h-[32px] w-[32px] items-center justify-center rounded-[8px] bg-violet font-serif text-[19px] leading-[1.14] text-white">
            D
          </span>

          <span className="text-[21px] font-bold text-ink">
            DevNotes
          </span>
        </Link>

        {/* Author Actions */}
        <div className="flex flex-wrap items-center gap-[6px]">
          <Link to="/users/new" className="btn-outline">
            Create Profile
          </Link>

          <Link to="/posts/new" className="btn-primary">
            + New Post
          </Link>
        </div>

      </div>
    </header>
  );
}