import Image from "next/image";
const services = [
  {
    icon: "📚",
    title: "Education Support",
    tamil: "கல்வி உதவி",
    description: "Help students with school fees, college fees, books, tuition and learning resources.",
    link: "#education",
  },
  {
    icon: "⚽",
    title: "Sports Support",
    tamil: "விளையாட்டு உதவி",
    description: "Support talented players with sports equipment, coaching and tournament expenses.",
    link: "#sports",
  },
];

export default function Home() {
  return (
    <main>
      <nav className="navbar">
        <a href="#" className="brand">
  <Image
    src="/images/kanmaniyapuram-logo.png"
    alt="Kanmaniyapuram Logo"
    width={65}
    height={65}
    priority
    className="brand-logo"
  />
  <span>
    <strong>Together We Grow</strong>
    <small>Kanmaniyapuram | ஒன்றிணைந்து வளர்வோம்</small>
  </span>
</a>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#education">Education</a>
          <a href="#sports">Sports</a>
          <a href="#support">Support Us</a>
        </div>

        <a href="#request" className="nav-button">
          Request Help
        </a>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">❤️ A COMMUNITY INITIATIVE</span>
          <h1>
            Together, We Can
            <span> Make a Difference.</span>
          </h1>
          <h2>ஒன்றிணைந்து மாற்றத்தை உருவாக்குவோம்.</h2>
          <p>
            Every student deserves an opportunity.
            Every talented sportsperson deserves a chance.
            Let's build a community where nobody is left behind.
          </p>

          <div className="hero-actions">
            <a href="#request" className="primary-button">
              Request Help →
            </a>
            <a href="#support" className="secondary-button">
              Become a Supporter
            </a>
          </div>
        </div>
      </section>

      <section className="intro" id="about">
        <span className="section-label">OUR PURPOSE</span>
        <h2>Small Contributions. Big Dreams.</h2>
        <p>
          We connect people who need help with people who are willing
          to make a difference through education and sports.
        </p>
      </section>

      <section className="services">
        {services.map((service) => (
          <article className="service-card" key={service.title}>
            <div className="service-icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <h4>{service.tamil}</h4>
            <p>{service.description}</p>
            <a href={service.link}>Explore support →</a>
          </article>
        ))}
      </section>

      <section className="support-section" id="support">
        <span className="section-label">BE PART OF THE CHANGE</span>
        <h2>Your Help Can Change Someone's Future.</h2>
        <p>
          Whether you contribute money, knowledge, time or resources,
          every contribution matters.
        </p>
        <div className="hero-actions">
          <a href="#request" className="primary-button">
            I Need Help
          </a>
          <a href="#volunteer" className="secondary-button">
            I Want to Help
          </a>
        </div>
      </section>

      <footer>
        <strong>Together We Grow 🌱</strong>
        <p>ஒன்றிணைந்து வளர்வோம்</p>
        <small>Built with ❤️ for our community.</small>
        <small>© 2026 Together We Grow.</small>
    </footer>
    </main>
  );
}

