import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import UserForm from "../components/UserForm";
import { useUser, useUpdateUser } from "../hooks/useUsers";
import type { UpdateUserDto } from "../types/user";

export default function EditUserPage() {
  const { id = "" } = useParams();
  const navigate = useNavigate();

  const { data: user, isPending, isError, error } = useUser(id);
  const updateUser = useUpdateUser();

  function handleSubmit(data: UpdateUserDto) {
    updateUser.mutate(
      {
        id,
        data: {
          name: data.name.trim(),
          email: data.email.trim().toLowerCase(),
        },
      },
      {
        onSuccess: () => {
          navigate(`/users/${id}`);
        },
      }
    );
  }

  if (isPending) {
    return <p className="p-10 text-center">Loading profile...</p>;
  }

  if (isError || !user) {
    return (
      <div className="mx-auto max-w-[650px] p-10">
        <p className="mb-4 text-red-600">
          {error?.message ?? "Profile not found."}
        </p>

        <Link to="/" className="text-violet hover:underline">
          Back to feed
        </Link>
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-[650px] px-5 py-8 md:px-[42px]">

      <Link
        to={`/users/${id}`}
        className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-violet hover:underline"
      >
        <ArrowLeft size={18} />
        Back to profile
      </Link>

      <h1 className="mb-2 font-serif text-[36px] leading-[1.14] text-ink">
        Edit profile
      </h1>

      <p className="mb-6 text-[15px] text-muted">
        Update your personal information.
      </p>

      <UserForm
        key={user.id}
        initialValues={{
          name: user.name,
          email: user.email,
        }}
        onSubmit={handleSubmit}
        isPending={updateUser.isPending}
        error={updateUser.error?.message}
        cancelTo={`/users/${id}`}
        isEditing
      />

    </section>
  );
}