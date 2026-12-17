import { Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import HomePage from "./pages/HomePage";
import PostDetailsPage from "./pages/PostDetailsPage";
import CreatePostPage from "./pages/CreatePostPage";
import EditPostPage from "./pages/EditPostPage";
import CreateUserPage from "./pages/CreateUserPage";
import UserDetailsPage from "./pages/UserDetailsPage";
import EditUserPage from "./pages/EditUserPage";
import UsersPage from "./pages/UsersPage";
import ReportsPage from "./pages/ReportsPage";
import NotFoundPage from "./pages/NotFoundPage";

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<HomePage />} />

        {/* Posts */}
        <Route
          path="posts/new"
          element={<CreatePostPage />}
        />

        <Route
          path="posts/:id"
          element={<PostDetailsPage />}
        />

        <Route
          path="posts/:id/edit"
          element={<EditPostPage />}
        />

        {/* Users */}
        <Route
          path="users/new"
          element={<CreateUserPage />}
        />

        <Route
          path="users/:id"
          element={<UserDetailsPage />}
        />
        <Route
          path="users/:id/edit"
          element={<EditUserPage />}
        />
        <Route path="users" element={<UsersPage />} />
        {/* Reports */}
        <Route path="reports" element={<ReportsPage />} />
        {/* Not Found */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
      
    </Routes>
  );
}