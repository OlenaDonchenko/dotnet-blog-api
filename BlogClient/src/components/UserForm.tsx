import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import type { CreateUserDto } from "../types/user";

interface UserFormProps {
  initialValues?: CreateUserDto;
  onSubmit: (data: CreateUserDto) => void;
  isPending: boolean;
  error?: string;
  isEditing?: boolean;
  cancelTo?: string;
}

export default function UserForm({
  initialValues,
  onSubmit,
  isPending,
  error,
  isEditing = false,
  cancelTo = "/",
}: UserFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateUserDto>({
    defaultValues: initialValues ?? {
      name: "",
      email: "",
    },
  });

  const inputClass =
    "w-full rounded-lg border border-line bg-paper px-3 py-3 text-sm text-ink outline-none focus:border-violet";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-5 rounded-[15px] border border-line bg-paper p-6 md:p-8"
    >

      {/* Name */}
      <div className="flex flex-col gap-2">
        <label htmlFor="name" className="text-sm font-semibold">
          Full Name
        </label>

        <input
          id="name"
          placeholder="Enter your name"
          autoComplete="name"
          {...register("name", {
            required: "Name is required.",
            maxLength: {
              value: 100,
              message: "Maximum 100 characters.",
            },
            validate: (value) =>
              value.trim().length > 0 || "Name is required.",
          })}
          className={inputClass}
        />

        {errors.name && (
          <p className="text-xs text-red-600">
            {errors.name.message}
          </p>
        )}
      </div>

      {/* Email */}
      <div className="flex flex-col gap-2">
        <label htmlFor="email" className="text-sm font-semibold">
          Email
        </label>

        <input
          id="email"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          {...register("email", {
            required: "Email is required.",
            maxLength: {
              value: 255,
              message: "Maximum 255 characters.",
            },
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Please enter a valid email address.",
            },
          })}
          className={inputClass}
        />

        {errors.email && (
          <p className="text-xs text-red-600">
            {errors.email.message}
          </p>
        )}
      </div>

      {/* API Error */}
      {error && (
        <p
          role="alert"
          className="rounded-lg bg-red-50 p-3 text-sm text-red-600"
        >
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
              : "Create Profile"}
        </button>

        <Link to={cancelTo} className="btn-outline">
            Cancel
        </Link>
      </div>

    </form>
  );
}