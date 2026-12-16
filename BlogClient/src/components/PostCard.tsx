import { Link } from "react-router-dom";
import type { Post } from "../types/post";

interface PostCardProps {
  post: Post;
  authorName: string;
}

const categoryStyles: Record<string, string> = {
  Technology: "bg-pale text-violet",
  Design: "bg-rose text-plum",
  Education: "bg-mint text-green",
  Travel: "bg-blue-100 text-blue-700",
  Lifestyle: "bg-amber-100 text-amber-700",
  "Artificial Intelligence": "bg-pale text-violet",
};

export default function PostCard({
  post,
  authorName,
}: PostCardProps) {
  const initials = authorName
    .split(" ")
    .filter(Boolean)
    .map((name) => name[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const formattedDate = new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(post.publishedAt));

  const excerpt =
    post.content.length > 180
      ? `${post.content.slice(0, 180)}...`
      : post.content;

  return (
    <article className="flex flex-col gap-2 rounded-[15px] border border-line bg-paper p-[18px] transition-shadow hover:shadow-sm">

      {/* Category and Date */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span
          className={`rounded-full px-[9px] py-1 text-[12px] font-semibold ${
            categoryStyles[post.categoryName] ??
            "bg-pale text-violet"
          }`}
        >
          {post.categoryName}
        </span>

        <time
          dateTime={post.publishedAt}
          className="text-[12px] text-muted"
        >
          {formattedDate}
        </time>
      </div>

      {/* Title */}
      <h3 className="font-serif text-[27px] leading-[1.14] text-ink">
        <Link to={`/posts/${post.id}`} className="hover:text-violet">
          {post.title}
        </Link>
      </h3>

      {/* Description */}
      <p className="break-words text-[15px] leading-[1.45] text-muted">
        {excerpt}
      </p>

      {/* Author and Read Button */}
      <div className="mt-1 flex flex-wrap items-center justify-between gap-3">

        <Link
          to={`/users/${post.userId}`}
          className="flex items-center gap-2"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-pale text-[12px] font-bold text-violet">
            {initials}
          </span>

          <span className="text-[14px] font-semibold text-violet hover:underline">
            {authorName}
          </span>
        </Link>

        <Link
          to={`/posts/${post.id}`}
          className="rounded-[10px] border border-[#a869de] bg-paper px-[11px] py-[6px] text-[13px] font-semibold text-violet shadow-[0_1px_9px_#9a63db2e] transition-colors hover:bg-pale"
        >
          Read
        </Link>

      </div>
    </article>
  );
}