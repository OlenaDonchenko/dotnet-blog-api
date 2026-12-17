import { Link } from "react-router-dom";
import { ArrowLeft, BookOpen } from "lucide-react";

export default function NotFoundPage() {
  return (
    <section className="mx-auto flex min-h-[500px] max-w-[650px] flex-col items-center justify-center px-5 py-16 text-center">

      <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-pale text-violet">
        <BookOpen size={36} strokeWidth={1.5} />
      </div>

      <span className="font-display text-[100px] font-bold leading-none text-violet">
        404
      </span>

      <h1 className="mb-4 mt-4 font-serif text-[36px] text-ink">
        Page not found
      </h1>

      <p className="mb-8 max-w-[400px] text-[15px] leading-relaxed text-muted">
        The page you are looking for may have been moved,
        deleted, or never existed.
      </p>

      <Link to="/" className="btn-primary gap-2">
        <ArrowLeft size={18} />
        Back to feed
      </Link>

    </section>
  );
}