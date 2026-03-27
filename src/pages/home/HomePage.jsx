import { Link } from "react-router-dom";

export default function HomePage() {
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
            <li className="header-menu-item"><Link to="/login">Login/Register</Link></li>
          </ul>
        </nav>
      </header>

      <div className="bg-light">
        <section className="login-cta">
          <h2>Have you been here before?</h2>
          <p><Link to="/login" className="btn btn-login">Go to Login / Register</Link></p>
        </section>

        <section className="highlighted">
          <p className="introduction">
            Hello, my name is <strong>Rylie Shepard</strong> front-end web developer and UX designer{" "}
            <em>from the United States</em>
          </p>

          <img
            src="/images/Shepard-(400-225-px).jpg"
            className="profile-image"
            alt="Rylie Shepard appearing as her VR self, smiling"
          />
        </section>
      </div>

      <div className="bg-light">
        <section className="profile">
          <h2>My Profile</h2>
          <p className="profile-description">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Rerum earum debitis tempora ea,
            omnis laboriosam facilis laborum, dolorem sint nisi provident animi enim iusto voluptates
            sit et. Vel magni quia, esse ipsum iusto dolorum in beatae facilis nam quod. Porro
            perferendis voluptatibus dignissimos repellat alias ex aliquid, doloremque veritatis
            provident blanditiis quaerat ullam magnam consequuntur! Expedita sit cumque officiis?
            Perspiciatis.
          </p>
        </section>
      </div>

      <div className="bg-dark">
        <h2>My Skills</h2>
        <div className="multi-column-container">
          <p className="column-item">Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsa, dicta!</p>
          <p className="column-item">Quo voluptas atque ad natus rem. Nam mollitia facere exercitationem!</p>
          <p className="column-item">At inventore facilis magni, dolores nesciunt quo fugiat similique voluptatibus!</p>
        </div>
      </div>

      <div className="bg-dark">
        <h2>My Recent Work</h2>
        <div className="multi-column-container">
          <p className="column-item">Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsa, dicta!</p>
          <p className="column-item">Quo voluptas atque ad natus rem. Nam mollitia facere exercitationem!</p>
          <p className="column-item">At inventore facilis magni, dolores nesciunt quo fugiat similique voluptatibus!</p>
        </div>
      </div>

      <div className="bg-dark">
        <h2>Testimonials</h2>
        <div>
          <p className="row-item">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quisquam natus, aut officiis
            ducimus atque adipisci sequi excepturi aperiam sint, facilis a accusamus sapiente tempora
            perspiciatis totam hic vero? Eaque, blanditiis.
          </p>

          <p className="row-item">
            Exercitationem esse, dolorem illum, eius earum voluptatum consequatur perspiciatis
            recusandae, cupiditate vero qui atque adipisci suscipit reiciendis dolorum delectus est.
            Similique sed sit in voluptatum adipisci. Blanditiis unde minus doloremque!
          </p>

          <p className="row-item">
            Qui, minus labore quis officia cum excepturi voluptas explicabo saepe sapiente odit
            laborum, veniam expedita? Eaque debitis ipsa praesentium, aut accusamus iusto blanditiis
            cum molestias sed quas nam quasi voluptatum!
          </p>
        </div>
      </div>

      <footer>Copyright &copy; 2025 Rylie Shepard</footer>
    </>
  );
}
