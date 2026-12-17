import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import PostForm from "../components/PostForm";
import { usePost, useUpdatePost } from "../hooks/usePosts";
import type { CreatePostDto } from "../types/post";

export default function EditPostPage() {
  const { id = "" } = useParams();
  const navigate = useNavigate();

  const { data: post, isPending, isError, error } = usePost(id);
  const updatePost = useUpdatePost();

  function handleSubmit(data: CreatePostDto) {
    updatePost.mutate(
      {
        id,
        data: {
          title: data.title.trim(),
          content: data.content.trim(),
          categoryId: data.categoryId,
        },
      },
      {
        onSuccess: () => {
          navigate(`/posts/${id}`);
        },
      }
    );
  }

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

  return (
    <section className="mx-auto max-w-[900px] px-5 py-8 md:px-[42px]">

      <Link
        to={`/posts/${id}`}
        className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-violet hover:underline"
      >
        <ArrowLeft size={18} />
        Back to post
      </Link>

      <h1 className="mb-2 font-serif text-[36px] leading-[1.14] text-ink">
        Edit post
      </h1>

      <p className="mb-6 text-[15px] text-muted">
        Update your ideas and save your changes.
      </p>

      <PostForm
        key={post.id}
        cancelTo={`/posts/${id}`}
        initialValues={{
          userId: post.userId,
          categoryId: post.categoryId,
          title: post.title,
          content: post.content,
        }}
        onSubmit={handleSubmit}
        isPending={updatePost.isPending}
        error={updatePost.error?.message}
        isEditing
      />

    </section>
  );
}