import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { useUsers } from "../hooks/useUsers";
import { useCategories } from "../hooks/useCategories";
import type { CreatePostDto } from "../types/post";

interface PostFormProps {
  initialValues?: CreatePostDto;
  onSubmit: (data: CreatePostDto) => void;
  isPending: boolean;
  error?: string;
  isEditing?: boolean;
  cancelTo?: string;
}

export default function PostForm({
  initialValues,
  onSubmit,
  isPending,
  error,
  isEditing = false,
  cancelTo = "/",
}: PostFormProps) {
  const { data: users = [] } = useUsers();
  const { data: categories = [] } = useCategories();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreatePostDto>({
    defaultValues: initialValues ?? {
      userId: "",
      categoryId: "",
      title: "",
      content: "",
    },
  });

  const inputClass =
    "w-full rounded-lg border border-line bg-paper px-3 py-3 text-sm text-ink outline-none focus:border-violet";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-5 rounded-[15px] border border-line bg-paper p-6 md:p-8"
    >

      {/* Author */}
      <div className="flex flex-col gap-2">
        <label htmlFor="userId" className="text-sm font-semibold">
          Author
        </label>

        <select
          id="userId"
          {...register("userId", {
            required: "Please select an author.",
          })}
          disabled={isEditing}
          className={inputClass}
        >
          <option value="">Select author</option>

          {users.map((user) => (
            <option key={user.id} value={user.id}>
              {user.name}
            </option>
          ))}
        </select>

        {errors.userId && (
          <p className="text-xs text-red-600">
            {errors.userId.message}
          </p>
        )}

        {!isEditing && (
          <Link
            to="/users/new"
            className="self-start text-xs font-semibold text-violet hover:underline"
          >
            Don't have a profile? Create one
          </Link>
        )}
      </div>

      {/* Category */}
      <div className="flex flex-col gap-2">
        <label htmlFor="categoryId" className="text-sm font-semibold">
          Category
        </label>

        <select
          id="categoryId"
          {...register("categoryId", {
            required: "Please select a category.",
          })}
          className={inputClass}
        >
          <option value="">Select category</option>

          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>

        {errors.categoryId && (
          <p className="text-xs text-red-600">
            {errors.categoryId.message}
          </p>
        )}
      </div>

      {/* Title */}
      <div className="flex flex-col gap-2">
        <label htmlFor="title" className="text-sm font-semibold">
          Title
        </label>

        <input
          id="title"
          placeholder="Give your post a title..."
          {...register("title", {
            required: "Title is required.",
            maxLength: {
              value: 200,
              message: "Maximum 200 characters.",
            },
            validate: (value) =>
              value.trim().length > 0 || "Title is required.",
          })}
          className={inputClass}
        />

        {errors.title && (
          <p className="text-xs text-red-600">
            {errors.title.message}
          </p>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col gap-2">
        <label htmlFor="content" className="text-sm font-semibold">
          Content
        </label>

        <textarea
          id="content"
          rows={10}
          placeholder="Share your ideas..."
          {...register("content", {
            required: "Content is required.",
            maxLength: {
              value: 10000,
              message: "Maximum 10,000 characters.",
            },
            validate: (value) =>
              value.trim().length > 0 || "Content is required.",
          })}
          className={`${inputClass} resize-y`}
        />

        {errors.content && (
          <p className="text-xs text-red-600">
            {errors.content.message}
          </p>
        )}
      </div>

      {/* API Error */}
      {error && (
        <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
          {error}
        </p>
      )}

      {/* Actions */}
      <div className="flex flex-wrap gap-3 border-t border-line pt-5">
        <button
          type="submit"
          disabled={isPending}
          className="btn-primary disabled:opacity-50"
        >
          {isPending
            ? "Saving..."
            : isEditing
              ? "Save Changes"
              : "Publish Post"}
        </button>

        <Link to={cancelTo} className="btn-outline">
        Cancel
        </Link>
      </div>

    </form>
  );
}