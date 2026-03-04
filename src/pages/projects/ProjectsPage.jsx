import { Link } from "react-router-dom";

export default function ProjectsPage() {
  return (
    <>
      <header>
        <h1>
          <Link to="/" className="logo">Rylie Shepard</Link>
        </h1>

        <nav>
          <ul className="header-nav-menu">
            <li className="header-menu-item">
              <Link to="/">Home</Link>
            </li>

            <li className="header-menu-item">
              <Link to="/projects">Ongoing Projects</Link>
            </li>

            <li className="header-menu-item">
              <a href="/images/Shepard.jpg" target="_blank" rel="noreferrer">
                Me
              </a>
            </li>

            <li className="header-menu-item">
              <Link to="/blog">Shepard's Blog Page</Link>
            </li>

            <li className="header-menu-item">
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
        </nav>
      </header>

      <h2>
        The following are projects I've completed as a result of my studies in
        software development.
      </h2>

      <ul>
        <li>
          <Link to="/giphy">Giphy API Project</Link>
        </li>

        <li>
          <Link to="/todos">Todo List React Project</Link>
        </li>

        <li>
          <span>Project 3 (Coming Soon)</span>
        </li>
      </ul>
    </>
  );
}
