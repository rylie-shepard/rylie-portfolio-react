export default function BlogPage() {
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

      <main>
        <article>
          <h2>My First Article</h2>
          <section>First Part (Hint: There&apos;s nothing here...)</section>
          <section>Second Part</section>
          <aside>Additional Content</aside>
        </article>

        <article>
          <h2>Second Article</h2>
          <p>Still Nothing...</p>
        </article>
      </main>

      <h2>Here are my pets~</h2>

      <div
        id="carouselExampleCaptions"
        className="carousel slide"
        data-bs-ride="carousel"
      >
        <div className="carousel-indicators">
          <button
            type="button"
            data-bs-target="#carouselExampleCaptions"
            data-bs-slide-to="0"
            className="active"
            aria-current="true"
            aria-label="Slide 1"
          />
          <button
            type="button"
            data-bs-target="#carouselExampleCaptions"
            data-bs-slide-to="1"
            aria-label="Slide 2"
          />
          <button
            type="button"
            data-bs-target="#carouselExampleCaptions"
            data-bs-slide-to="2"
            aria-label="Slide 3"
          />
        </div>

        <div className="carousel-inner">
          <div className="carousel-item active">
            <img
              src="/images/3f5e51b3-dd63-4d2a-abab-74480351c647.jpg"
              className="d-block w-100 custom-carousel-img"
              alt="Douglas"
            />
            <div className="carousel-caption d-none d-md-block">
              <h5 className="carousel-text-p">Douglas</h5>
              <p className="carousel-text-p">
                This baby is Douglas; a mix of many breeds including, but not limited to;
                austrailian cattle dog, american mini sheperd, bulldog, and even a little husky as well.
                He&apos;s incredibly smart, polite, and very loyal to his sibling pets and his mom (me).
              </p>
            </div>
          </div>

          <div className="carousel-item">
            <img
              src="/images/30076aae-63fc-40f7-876e-b70393b7d3fc.jpg"
              className="d-block w-100 custom-carousel-img"
              alt="Jason"
            />
            <div className="carousel-caption d-none d-md-block">
              <h5 className="carousel-text-p">Jason</h5>
              <p className="carousel-text-p">
                Jason here is a husky, though I&apos;m not sure if he has anything else in his blood...
                He just so happens to be the quietest husky I&apos;ve ever met, though still pretty rude.
                When he demands it, he will roll over at your feet untill you scratch his belly and he&apos;ll be
                very upset if you don&apos;t oblige.
              </p>
            </div>
          </div>

          <div className="carousel-item">
            <img
              src="/images/9dc61bed-cb60-4fac-b175-c2f4cfbf0f09.jpg"
              className="d-block w-100 custom-carousel-img"
              alt="Potato"
            />
            <div className="carousel-caption d-none d-md-block">
              <h5 className="carousel-text-p">Potato</h5>
              <p className="carousel-text-p">
                This lovely lady is Potato. She is a Cinnamon Ball Python naitive to tropical Africa
                who is very docile and friendly, though warry of new people. Still the most polite of my babies.
              </p>
            </div>
          </div>
        </div>

        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carouselExampleCaptions"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>

        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carouselExampleCaptions"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>

      <footer>Copyright &copy; 2025 Rylie Shepard</footer>
    </>
  );
}
