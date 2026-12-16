import { useUsers } from "./hooks/useUsers";
import { usePosts } from "./hooks/usePosts";
import { useCategories } from "./hooks/useCategories";

function App() {
  const users = useUsers();
  const posts = usePosts();
  const categories = useCategories();

  if (
    users.isPending ||
    posts.isPending ||
    categories.isPending
  ) {
    return <p>Loading...</p>;
  }

  if (users.isError || posts.isError || categories.isError) {
    return (
      <p className="p-8 text-red-600">
        API error:{" "}
        {users.error?.message ||
          posts.error?.message ||
          categories.error?.message}
      </p>
    );
  }

  return (
    <main className="min-h-screen bg-slate-100 p-8">
      <h1 className="mb-6 text-3xl font-bold text-violet-700">
        Blog API Connection Test
      </h1>

      <p className="mb-6 font-semibold text-green-600">
        Backend connected successfully!
      </p>

      <div className="grid gap-6 md:grid-cols-3">
        <section className="rounded-xl bg-white p-6 shadow">
          <h2 className="mb-4 text-xl font-bold">
            Users ({users.data?.length})
          </h2>

          {users.data?.map((user) => (
            <p key={user.id}>{user.name}</p>
          ))}
        </section>

        <section className="rounded-xl bg-white p-6 shadow">
          <h2 className="mb-4 text-xl font-bold">
            Posts ({posts.data?.length})
          </h2>

          {posts.data?.map((post) => (
            <p key={post.id}>{post.title}</p>
          ))}
        </section>

        <section className="rounded-xl bg-white p-6 shadow">
          <h2 className="mb-4 text-xl font-bold">
            Categories ({categories.data?.length})
          </h2>

          {categories.data?.map((category) => (
            <p key={category.id}>{category.name}</p>
          ))}
        </section>
      </div>
    </main>
  );
}

export default App;