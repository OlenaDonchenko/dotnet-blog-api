import { Link, useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Pencil, Trash2 } from "lucide-react";
import { usePost, useDeletePost } from "../hooks/usePosts";
import { useUsers } from "../hooks/useUsers";

export default function PostDetailsPage() {
  const { id = "" } = useParams();
  const navigate = useNavigate();
    const deletePost = useDeletePost();

    function handleDelete() {
    const confirmed = window.confirm(
        "Are you sure you want to delete this post? This action cannot be undone."
    );

    if (!confirmed) return;

    deletePost.mutate(id, {
        onSuccess: () => {
        navigate("/");
        },
    });
    }

  const { data: post, isPending, isError, error } = usePost(id);
  const { data: users = [] } = useUsers();

  if (isPending) {
    return <p className="p-10 text-center">Loading post...</p>;
  }

  if (isError || !post) {
    return (
      <div className="mx-auto max-w-[900px] p-10">
        <p className="mb-4 text-red-600">
          {error?.message ?? "Post not found."}
        </p>

        <Link to="/" className="text-violet hover:underline">
          Back to feed
        </Link>
      </div>
    );
  }

  const authorName =
    users.find((user) => user.id === post.userId)?.name ??
    "Unknown author";

  const formattedDate = new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(post.publishedAt));

  return (
    <section className="mx-auto max-w-[900px] px-5 py-8 md:px-[42px]">

      {/* Back Navigation */}
      <Link
        to="/"
        className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-violet hover:underline"
      >
        <ArrowLeft size={18} />
        Back to feed
      </Link>

      {/* Post */}
      <article className="rounded-[15px] border border-line bg-paper p-6 md:p-10">

        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <span className="rounded-full bg-pale px-3 py-1 text-xs font-semibold text-violet">
            {post.categoryName}
          </span>

          <time className="text-sm text-muted" dateTime={post.publishedAt}>
            {formattedDate}
          </time>
        </div>

        <h1 className="mb-5 break-words font-serif text-[36px] leading-[1.14] text-ink md:text-[48px]">
          {post.title}
        </h1>

        {/* Author */}
        <Link
          to={`/users/${post.userId}`}
          className="mb-6 flex items-center gap-3"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-pale font-bold text-violet">
            {authorName.charAt(0).toUpperCase()}
          </span>

          <span className="font-semibold text-violet">
            {authorName}
          </span>
        </Link>

        {/* Full Content */}
        <div className="border-t border-line pt-6">
          <p className="whitespace-pre-wrap break-words text-[17px] leading-[1.8] text-ink">
            {post.content}
          </p>
        </div>

        {/* Post Actions */}
        <div className="mt-8 flex flex-wrap gap-3 border-t border-line pt-6">
          <Link
            to={`/posts/${post.id}/edit`}
            className="btn-outline gap-2"
          >
            <Pencil size={16} />
            Edit Post
          </Link>

          <button
            type="button"
            onClick={handleDelete}
            disabled={deletePost.isPending}
            className="inline-flex h-[42px] items-center justify-center gap-2 rounded-[10px] border border-red-200 px-4 text-sm font-semibold text-red-600 transition-colors hover:bg-red-50 disabled:opacity-50"
            >
            <Trash2 size={16} />

            {deletePost.isPending ? "Deleting..." : "Delete Post"}
            </button>
        </div>
        {deletePost.isError && (
            <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
                {deletePost.error.message}
            </p>
            )}
      </article>
    </section>
  );
}