import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGithub,
  faLinkedinIn,
  faXTwitter,
} from "@fortawesome/free-brands-svg-icons";
import AgentBriefing from "./agent-briefing";

const socials = [
  { label: "Vladimir Haltakov on X", href: "https://x.com/haltakov", icon: faXTwitter },
  {
    label: "Vladimir Haltakov on LinkedIn",
    href: "https://www.linkedin.com/in/haltakov",
    icon: faLinkedinIn,
  },
  { label: "Vladimir Haltakov on GitHub", href: "https://github.com/haltakov", icon: faGithub },
] as const;

const products = [
  {
    name: "SimplePost",
    label: "Social publishing",
    description: "Draft in ChatGPT or Claude, preview each post, and schedule it across 10 social networks from the same chat.",
    href: "https://simplepost.social",
    accent: "violet",
    icon: "/products/simple-post-icon.png",
    screenshot: "/products/simple-post-launch.jpg",
    imageAlt: "A social post preview in the SimplePost chat app",
  },
  {
    name: "Simple Photo",
    label: "Photo galleries",
    description: "Turn photos and videos into shareable galleries. AI suggests how to group them and which near-duplicates to hide.",
    href: "https://simple.photo",
    accent: "blue",
    icon: "/products/simple-photo-icon.png",
    screenshot: "/products/simple-photo-launch.jpg",
    imageAlt: "Trip photos grouped by place in Simple Photo",
  },
  {
    name: "Simple Muscle",
    label: "Strength training",
    description: "Connect ChatGPT or Claude to plan workouts, then track your sets on iPhone or Apple Watch.",
    href: "https://simplemuscle.ai",
    accent: "indigo",
    icon: "/products/simple-muscle-icon.png",
    screenshot: "/products/simple-muscle-launch.jpg",
    imageAlt: "Simple Muscle workout plan, set logger, and Apple Watch controls",
  },
  {
    name: "Simple Unmark",
    label: "AI text cleanup",
    description: "Remove invisible characters from AI-generated text and rewrite it to reduce statistical watermark patterns.",
    href: "https://simpleunmark.com",
    accent: "teal",
    icon: "/products/simple-unmark-icon.png",
    screenshot: "/products/simple-unmark-launch.jpg",
    imageAlt: "Original and rewritten text side by side in Simple Unmark",
  },
  {
    name: "Simple Listen",
    label: "Personal podcasts",
    description: "Turn articles, newsletters, and AI responses into narrated episodes in your private podcast feed.",
    href: "https://simplelisten.com",
    accent: "orange",
    icon: "/products/simple-listen-icon.png",
    screenshot: "/products/simple-listen-launch.jpg",
    imageAlt: "A Simple Listen feed playing in Apple Podcasts",
  },
  {
    name: "Leoline",
    label: "Stories for kids",
    description: "Kids ask for a story out loud. Leoline tells it based on their age, interests, and the settings their parents choose.",
    href: "https://leoline.fun",
    accent: "orange",
    icon: "/products/leoline-icon.png",
    screenshot: "/products/leoline-launch.jpg",
    imageAlt: "Leoline’s orange rabbit inviting a child to start a story",
  },
] as const;

const company = {
  legalName: "Creafex Lab Vladimir Haltakov",
  city: "Munich",
  country: "Germany",
  vatID: "DE453934731",
};

function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://creafexlab.com/#organization",
    name: "Creafex Lab",
    legalName: company.legalName,
    vatID: company.vatID,
    address: {
      "@type": "PostalAddress",
      addressLocality: company.city,
      addressCountry: "DE",
    },
    url: "https://creafexlab.com",
    logo: "https://creafexlab.com/logo-mark.png",
    description:
      "Creafex Lab builds and operates self-serve software products. Vladimir Haltakov is its solo founder and developer.",
    founder: {
      "@type": "Person",
      "@id": "https://haltakov.com/#person",
      name: "Vladimir Haltakov",
      url: "https://haltakov.com",
      jobTitle: "Software engineer and founder",
      sameAs: [
        "https://github.com/haltakov",
        "https://www.linkedin.com/in/haltakov/",
        "https://x.com/haltakov",
      ],
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg
      className={diagonal ? "arrow arrow--diagonal" : "arrow"}
      viewBox="0 0 20 20"
      aria-hidden="true"
    >
      <path d="M4 10h11M11 5l5 5-5 5" />
    </svg>
  );
}

export default function Home() {
  return (
    <main>
      <div className="page-shell">
        <header className="site-header">
          <a className="brand" href="#" aria-label="Creafex Lab, home">
            <Image
              className="brand-logo"
              src="/logo-mark.png"
              alt=""
              aria-hidden="true"
              width={256}
              height={256}
              priority
            />
            <span>Creafex Lab</span>
          </a>

          <a className="founder-link" href="#contact">
            About the founder
            <Arrow />
          </a>
        </header>

        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <h1 id="hero-title">I build and run my own software.</h1>
            <p>
              I&apos;m Vladimir Haltakov, the solo founder of Creafex Lab in Munich.
              I develop all six apps here. You can get started with each one on
              its own website.
            </p>
            <a className="hero-link" href="#projects">
              Browse the products
              <Arrow />
            </a>
          </div>
          <Image
            className="hero-art"
            src="/logo-hero.png"
            alt=""
            aria-hidden="true"
            width={1000}
            height={1187}
            sizes="(max-width: 760px) 200px, 30vw"
          />
        </section>

        <section className="projects" id="projects" aria-labelledby="projects-title">
          <div className="section-heading">
            <h2 id="projects-title">Products</h2>
            <p>
              <a href="https://simplepost.social/pricing/">SimplePost</a> and{" "}
              <a href="https://simple.photo/#pricing">Simple Photo</a> both
              offer monthly subscriptions.
            </p>
          </div>

          <div className="project-grid">
            {products.map((product, index) => (
              <a
                className={`project-card project-card--${product.accent}`}
                href={product.href}
                target="_blank"
                rel="noreferrer"
                key={product.name}
              >
                <div className="project-preview">
                  <Image
                    className="project-screenshot"
                    src={product.screenshot}
                    alt={product.imageAlt}
                    width={1270}
                    height={760}
                    sizes="(max-width: 760px) calc(100vw - 54px), (max-width: 1100px) 46vw, 520px"
                    priority={index === 0}
                    fetchPriority={index === 0 ? "high" : "auto"}
                  />
                  <span className="project-arrow">
                    <Arrow diagonal />
                  </span>
                </div>
                <div className="project-card__body">
                  <div className="project-label">
                    <Image
                      src={product.icon}
                      alt=""
                      aria-hidden="true"
                      width={24}
                      height={24}
                    />
                    <span>{product.label}</span>
                  </div>
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>
                </div>
                <span className="project-url">
                  {product.href.replace("https://", "")}
                </span>
              </a>
            ))}
          </div>
        </section>

        <AgentBriefing />

        <section
          className="contact-strip"
          id="contact"
          aria-labelledby="contact-title"
        >
          <div className="contact-strip__mark" aria-hidden="true">
            VH
          </div>
          <div>
            <h2 id="contact-title">Vladimir Haltakov, founder</h2>
            <p>
              I spent 12 years working on computer vision and localization at
              BMW, earned a PhD in machine learning at the Technical University
              of Munich, and later led engineering at a startup.
            </p>
          </div>
          <a
            className="contact-strip__link"
            href="https://haltakov.com/about"
            target="_blank"
            rel="noreferrer"
          >
            More about me
            <Arrow diagonal />
          </a>
        </section>

        <footer>
          <a className="brand brand--footer" href="#">
            <Image
              className="brand-logo brand-logo--small"
              src="/logo-mark.png"
              alt=""
              aria-hidden="true"
              width={256}
              height={256}
            />
            <span>Creafex Lab</span>
          </a>
          <ul className="social">
            {socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                >
                  <FontAwesomeIcon icon={social.icon} />
                </a>
              </li>
            ))}
          </ul>
          <div className="company-details" id="company-information">
            <strong>Company information</strong>
            <div>© {new Date().getFullYear()} {company.legalName}</div>
            <div>Registered address · {company.city}, {company.country}</div>
            <div>VAT ID (USt-IdNr.) · {company.vatID}</div>
          </div>
        </footer>
      </div>
      <JsonLd />
    </main>
  );
}
