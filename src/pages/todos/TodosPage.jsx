import TodosApp from "./TodosApp";

export default function TodosPage() {
  return (
    <>
      <header>
        <h1>
          <a href="/" className="logo">Rylie Shepard</a>
        </h1>

        <nav>
          <ul className="header-nav-menu">
            <li className="header-menu-item"><a href="/">Home</a></li>
            <li className="header-menu-item"><a href="/projects">Ongoing Projects</a></li>
            <li className="header-menu-item">
              <a href="/images/Shepard.jpg" target="_blank" rel="noreferrer">Me</a>
            </li>
            <li className="header-menu-item"><a href="/blog">Shepard&apos;s Blog Page</a></li>
            <li className="header-menu-item"><a href="/contact">Contact</a></li>
          </ul>
        </nav>
      </header>

      <TodosApp />

      <footer>
        Copyright &copy; 2025 Rylie Shepard
      </footer>
    </>
  );
}
