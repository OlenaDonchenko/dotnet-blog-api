import { Link, useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Pencil, Trash2, Plus } from "lucide-react";
import {
  useUser,
  useUserPosts,
  useDeleteUser,
} from "../hooks/useUsers";
import PostCard from "../components/PostCard";

export default function UserDetailsPage() {
  const { id = "" } = useParams();

  const navigate = useNavigate();
    const deleteUser = useDeleteUser();

  const {
    data: user,
    isPending,
    isError,
    error,
  } = useUser(id);

  const {
    data: posts = [],
    isPending: postsLoading,
    isError: postsError,
  } = useUserPosts(id);

  function handleDelete() {
    const confirmed = window.confirm(
        "Are you sure you want to delete this profile? All publications by this author will also be permanently deleted."
    );

    if (!confirmed) return;

    deleteUser.mutate(id, {
        onSuccess: () => {
        navigate("/");
        },
    });
    }

  if (isPending) {
    return <p className="p-10 text-center">Loading profile...</p>;
  }

  if (isError || !user) {
    return (
      <div className="mx-auto max-w-[900px] p-10">
        <p className="mb-4 text-red-600">
          {error?.message ?? "Profile not found."}
        </p>

        <Link to="/" className="text-violet hover:underline">
          Back to feed
        </Link>
      </div>
    );
  }

  const initials = user.name
    .split(" ")
    .filter(Boolean)
    .map((name) => name[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const joinedDate = new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(user.createdAt));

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

      {/* Profile Card */}
      <div className="rounded-[15px] border border-line bg-paper p-6 md:p-8">

        <div className="flex flex-wrap items-center gap-5">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-pale text-[28px] font-bold text-violet">
            {initials}
          </div>

          <div>
            <span className="text-xs font-semibold tracking-wider text-violet uppercase">
              DevNotes Author
            </span>

            <h1 className="break-words font-serif text-[36px] text-ink">
              {user.name}
            </h1>

            <p className="text-sm text-muted">
              Member since {joinedDate}
            </p>
          </div>
        </div>

        {/* Profile Statistics */}
        <div className="mt-6 rounded-[12px] bg-bg p-4">
          <p className="text-[28px] font-bold text-violet">
            {postsLoading || postsError ? "—" : posts.length}
          </p>

          <p className="text-sm text-muted">
            Published posts
          </p>
        </div>

        {/* Profile Actions */}
        <div className="mt-6 flex flex-wrap gap-3 border-t border-line pt-5">
          <Link
            to={`/users/${user.id}/edit`}
            className="btn-outline gap-2"
          >
            <Pencil size={16} />
            Edit Profile
          </Link>

          <button
            type="button"
            onClick={handleDelete}
            disabled={deleteUser.isPending}
            className="inline-flex h-[42px] items-center gap-2 rounded-[10px] border border-red-200 px-4 text-sm font-semibold text-red-600 transition-colors hover:bg-red-50 disabled:opacity-50"
            >
            <Trash2 size={16} />

            {deleteUser.isPending
                ? "Deleting..."
                : "Delete Profile"}
            </button>
        </div>
        {deleteUser.isError && (
            <p
                role="alert"
                className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-600"
            >
                {deleteUser.error.message}
            </p>
            )}
      </div>

      {/* Author Posts */}
      <div className="mt-8 flex flex-col gap-4">

        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-serif text-[33px] text-ink">
            Publications
          </h2>

          <Link to="/posts/new" className="btn-primary gap-2">
            <Plus size={16} />
            New Post
          </Link>
        </div>

        {postsLoading && (
          <p className="text-muted">Loading publications...</p>
        )}

        {postsError && (
          <p className="text-red-600">
            Unable to load publications.
          </p>
        )}

        {!postsLoading && !postsError && posts.length === 0 && (
          <div className="rounded-[15px] border border-line bg-paper p-8 text-center">
            <p className="font-semibold text-ink">
              No publications yet
            </p>

            <p className="mt-2 text-sm text-muted">
              Every great idea starts with a first post.
            </p>
          </div>
        )}

        {posts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            authorName={user.name}
          />
        ))}

      </div>

    </section>
  );
}