import { BrowserRouter, Routes, Route } from "react-router-dom";

import HomePage from "./pages/home/HomePage";
import BlogPage from "./pages/blog/BlogPage";
import ContactPage from "./pages/contact/ContactPage";
import TodosPage from "./pages/todos/TodosPage";
import ProjectsPage from "./pages/projects/ProjectsPage";
import LoginPage from "./pages/login/LoginPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/todos" element={<TodosPage />} />
        <Route path="/blog" element={<BlogPage />} />
	      <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/login" element={<LoginPage />} />
      </Routes>
    </BrowserRouter>
  );
}
