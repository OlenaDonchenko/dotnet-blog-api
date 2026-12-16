import { useState } from "react";
import Hero from "../components/Hero";
import PostFilters from "../components/PostFilters";
import PostCard from "../components/PostCard";
import { usePosts } from "../hooks/usePosts";
import { useUsers } from "../hooks/useUsers";
import type { PostFilter } from "../types/post";

export default function HomePage() {
  const [filter, setFilter] = useState<PostFilter>({});

  const {
    data: posts = [],
    isPending,
    isError,
    error,
  } = usePosts(filter);

  const { data: users = [] } = useUsers();

  const authors = new Map(
    users.map((user) => [user.id, user.name])
  );

  return (
    <>
      <Hero />

      <section className="mx-auto max-w-[1180px] px-5 py-6 md:px-[42px]">
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[228px_minmax(0,1fr)]">

          {/* Sidebar Filters */}
          <aside>
            <PostFilters onFilterChange={setFilter} />
          </aside>

          {/* Posts Feed */}
          <div className="flex min-w-0 flex-col gap-4">

            <div className="flex items-center justify-between">
              <h2 className="font-serif text-[33px] leading-[1.14] text-ink">
                Posts
              </h2>

              {!isPending && !isError && (
                <span className="text-[13px] text-muted">
                  Found: {posts.length}
                </span>
              )}
            </div>

            {isPending && (
              <p className="text-muted">Loading posts...</p>
            )}

            {isError && (
              <p className="rounded-lg bg-red-50 p-4 text-red-600">
                {error.message}
              </p>
            )}

            {!isPending && !isError && posts.length === 0 && (
              <p className="rounded-[15px] border border-line bg-paper p-6 text-muted">
                No posts found. Try changing your filters.
              </p>
            )}

            {posts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                authorName={
                  authors.get(post.userId) ?? "Unknown author"
                }
              />
            ))}

          </div>
        </div>
      </section>
    </>
  );
}