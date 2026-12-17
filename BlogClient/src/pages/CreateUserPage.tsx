import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, UserRound } from "lucide-react";
import UserForm from "../components/UserForm";
import { useCreateUser } from "../hooks/useUsers";
import type { CreateUserDto } from "../types/user";

export default function CreateUserPage() {
  const navigate = useNavigate();
  const createUser = useCreateUser();

  function handleSubmit(data: CreateUserDto) {
    createUser.mutate(
      {
        name: data.name.trim(),
        email: data.email.trim().toLowerCase(),
      },
      {
        onSuccess: (user) => {
          navigate(`/users/${user.id}`);
        },
      }
    );
  }

  return (
    <section className="mx-auto max-w-[650px] px-5 py-8 md:px-[42px]">

      <Link
        to="/"
        className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-violet hover:underline"
      >
        <ArrowLeft size={18} />
        Back to feed
      </Link>

      {/* Profile Icon */}
      <div className="mb-5 flex h-[72px] w-[72px] items-center justify-center rounded-full bg-pale text-violet">
        <UserRound size={32} strokeWidth={1.5} />
      </div>

      <h1 className="mb-2 font-serif text-[36px] leading-[1.14] text-ink">
        Create your profile
      </h1>

      <p className="mb-6 text-[15px] text-muted">
        Join DevNotes and start sharing your ideas.
      </p>

      <UserForm
        onSubmit={handleSubmit}
        isPending={createUser.isPending}
        error={createUser.error?.message}
      />

    </section>
  );
}