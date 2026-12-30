
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/Blog.css";

const blogCategories = [
  "All Articles",
  "Healthcare in India",
  "Treatments",
  "Medical Travel",
  "Patient Guidance",
];

const articles = [
  {
    category: "Healthcare in India",
    number: "01",
    title: "Understanding Healthcare Options in India",
    description:
      "An introduction to India's healthcare landscape, hospital options and the factors international patients may want to consider.",
    tag: "Healthcare Guide",
  },
  {
    category: "Treatments",
    number: "02",
    title: "How to Research Treatment Options Abroad",
    description:
      "Important questions to discuss with qualified medical professionals when comparing treatment options and care providers.",
    tag: "Treatment Guide",
  },
  {
    category: "Medical Travel",
    number: "03",
    title: "Preparing for a Medical Trip to India",
    description:
      "An overview of travel planning, documentation, accommodation and practical arrangements to consider before travelling.",
    tag: "Travel Guide",
  },
  {
    category: "Patient Guidance",
    number: "04",
    title: "Medical Records: What Patients Should Prepare",
    description:
      "A practical overview of medical documents and reports that may be useful when communicating with healthcare providers.",
    tag: "Patient Guide",
  },
  {
    category: "Healthcare in India",
    number: "05",
    title: "Choosing a Healthcare Destination in India",
    description:
      "Explore factors such as provider availability, location, travel access and personal requirements when considering a destination.",
    tag: "Destination Guide",
  },
  {
    category: "Medical Travel",
    number: "06",
    title: "Planning Your Stay During Medical Travel",
    description:
      "Considerations around accommodation, local transport, support arrangements and planning a comfortable stay.",
    tag: "Travel Guide",
  },
];

function Blog() {
  return (
    <>
      <Navbar />

      <main className="blog-page">

        {/* HERO */}

        <section className="blog-hero">
          <div className="blog-hero-content">
            <p className="blog-eyebrow">AUREVIA JOURNAL</p>

            <h1>
              Knowledge for a
              <br />
              <span>More Informed Journey.</span>
            </h1>

            <p className="blog-hero-description">
              Explore useful perspectives on healthcare in India,
              treatment research, medical travel and the patient
              experience.
            </p>

            <a href="#blog-articles" className="blog-hero-link">
              Explore Articles <span>↓</span>
            </a>
          </div>

          <div className="blog-hero-side">
            <span className="blog-side-number">A / 01</span>
            <div className="blog-side-line"></div>
            <p>
              Healthcare insights.
              <br />
              Patient guidance.
              <br />
              Better preparation.
            </p>
          </div>
        </section>

        {/* FEATURED ARTICLE */}

        <section className="blog-featured">
          <div className="blog-featured-label">
            <span>EDITOR'S PICK</span>
            <span>FEATURED TOPIC</span>
          </div>

          <div className="blog-featured-content">
            <div className="blog-featured-visual">
              <div className="blog-visual-circle">
                <span>INDIA</span>
                <div className="blog-visual-cross">+</div>
              </div>
              <span className="blog-visual-caption">
                HEALTHCARE & PATIENT JOURNEY
              </span>
            </div>

            <div className="blog-featured-text">
              <p className="blog-card-category">
                HEALTHCARE IN INDIA
              </p>

              <h2>
                Exploring Healthcare in India:
                A Starting Point for International Patients
              </h2>

              <p>
                Understanding healthcare options in another country
                begins with asking the right questions. Explore the
                key areas patients may want to research before
                considering healthcare in India.
              </p>

              <span className="blog-coming-soon">
                FEATURED ARTICLE · COMING SOON
              </span>
            </div>
          </div>
        </section>

        {/* ARTICLES */}

        <section className="blog-articles-section" id="blog-articles">

          <div className="blog-section-heading">
            <div>
              <p className="blog-eyebrow">THE AUREVIA JOURNAL</p>
              <h2>Explore Our Topics</h2>
            </div>

            <p>
              Information and practical perspectives to help
              you prepare for your healthcare journey.
            </p>
          </div>

          <div className="blog-categories">
            {blogCategories.map((category, index) => (
              <span
                className={index === 0 ? "blog-category active" : "blog-category"}
                key={category}
              >
                {category}
              </span>
            ))}
          </div>

          <div className="blog-article-grid">
            {articles.map((article) => (
              <article className="blog-article-card" key={article.number}>

                <div className="blog-article-top">
                  <span>{article.tag}</span>
                  <span>{article.number}</span>
                </div>

                <div className="blog-article-body">
                  <p className="blog-card-category">
                    {article.category}
                  </p>

                  <h3>{article.title}</h3>

                  <p className="blog-article-description">
                    {article.description}
                  </p>
                </div>

                <div className="blog-article-bottom">
                  <span>ARTICLE COMING SOON</span>
                  <span className="blog-article-arrow">↗</span>
                </div>

              </article>
            ))}
          </div>

        </section>

        {/* CTA */}

        <section className="blog-cta">
          <div>
            <p className="blog-eyebrow">YOUR NEXT STEP</p>

            <h2>
              Need guidance for your
              healthcare journey?
            </h2>

            <p>
              Our team can help you understand the coordination
              process and explore the assistance available.
            </p>
          </div>

          <a href="/get-assistance">
            Get Assistance <span>↗</span>
          </a>
        </section>

      </main>

      <Footer />
    </>
  );
}

export default Blog;
