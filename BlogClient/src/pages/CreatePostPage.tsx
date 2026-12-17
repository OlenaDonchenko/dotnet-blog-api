import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import PostForm from "../components/PostForm";
import { useCreatePost } from "../hooks/usePosts";
import type { CreatePostDto } from "../types/post";

export default function CreatePostPage() {
  const navigate = useNavigate();
  const createPost = useCreatePost();

  function handleSubmit(data: CreatePostDto) {
    createPost.mutate(
      {
        ...data,
        title: data.title.trim(),
        content: data.content.trim(),
      },
      {
        onSuccess: (post) => {
          navigate(`/posts/${post.id}`);
        },
      }
    );
  }

  return (
    <section className="mx-auto max-w-[900px] px-5 py-8 md:px-[42px]">

      <Link
        to="/"
        className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-violet hover:underline"
      >
        <ArrowLeft size={18} />
        Back to feed
      </Link>

      <h1 className="mb-2 font-serif text-[36px] leading-[1.14] text-ink">
        Create a new post
      </h1>

      <p className="mb-6 text-[15px] text-muted">
        Share your ideas with the DevNotes community.
      </p>

      <PostForm
        onSubmit={handleSubmit}
        isPending={createPost.isPending}
        error={createPost.error?.message}
      />

    </section>
  );
}