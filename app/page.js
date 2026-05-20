import RegistrationForm from "./components/RegistrationForm";

const products = [
  "Standard",
  "Pro",
  "Enterprise"
];

const categories = [
  { label: "Download Products", href: "#products" },
  { label: "Comparison", href: "#products" },
  { label: "Gallery", href: "#products" },
  { label: "System Requirements", href: "#products" },
  { label: "Support", href: "#products" },
  { label: "Learning", href: "#products" },
  { label: "Pricing", href: "#products" },
  { label: "Book a Demo", href: "#register" }
];

const footerLinks = [
  { label: "Products", href: "#products" },
  { label: "Comparison", href: "#categories" },
  { label: "Gallery", href: "#categories" },
  { label: "Support", href: "#categories" },
  { label: "Learning", href: "#categories" },
  { label: "Registration", href: "#register" }
];

export default function Home() {
  return (
    <>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="ArchMaster Singapore home">
          <span className="brand-mark" aria-hidden="true">
            AM
          </span>
          <span className="brand-text">ArchMaster Singapore</span>
        </a>
        <nav className="main-nav" aria-label="Primary navigation">
          <a href="#products">Products</a>
          <a href="#categories">Categories</a>
          <a href="#register" className="nav-action">
            Register
          </a>
        </nav>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-inner">
            <div>
              <p className="eyebrow">Singapore Edition</p>
              <h1 id="hero-title">ArchMaster Singapore</h1>
              <p className="product-title">3D Home Design Software</p>
            </div>
          </div>
        </section>

        <section className="band" id="products" aria-labelledby="products-title">
          <div className="section-head">
            <div>
              <p className="section-label">Products</p>
              <h2 id="products-title">Product Titles</h2>
            </div>
          </div>
          <div className="product-grid">
            {products.map((product) => (
              <article className="product-card" key={product}>
                <span>ArchMaster 3D</span>
                <strong>{product}</strong>
              </article>
            ))}
          </div>
        </section>

        <section className="band category-band" id="categories" aria-labelledby="categories-title">
          <div className="section-head">
            <div>
              <p className="section-label">Categories</p>
              <h2 id="categories-title">Sections</h2>
            </div>
          </div>
          <div className="category-grid">
            {categories.map((category) => (
              <a className="category-card" href={category.href} key={category.label}>
                {category.label}
              </a>
            ))}
          </div>
        </section>

        <section className="band register-band" id="register" aria-labelledby="register-title">
          <div className="register-wrap">
            <div className="register-title">
              <p className="section-label">User Registration</p>
              <h2 id="register-title">Register for ArchMaster Singapore</h2>
            </div>
            <RegistrationForm />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <strong>ArchMaster Singapore</strong>
          <nav className="footer-links" aria-label="Footer categories">
            {footerLinks.map((link) => (
              <a href={link.href} key={link.label}>
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </footer>
    </>
  );
}
