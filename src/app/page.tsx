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

const projects = [
  {
    name: "Simple Photo",
    label: "Photo stories",
    description: "AI picks the best shots from your camera roll, hides near-duplicates, and groups photos and videos into a gallery you can review and share.",
    href: "https://simple.photo",
    accent: "blue",
    icon: "/products/simple-photo-icon.png",
    screenshot: "/products/simple-photo-launch.jpg",
    imageAlt: "Trip photos grouped by place in Simple Photo",
  },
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
    name: "Simple Muscle",
    label: "Strength training",
    description: "Plan workouts with ChatGPT or Claude, log sets on your iPhone or Apple Watch, and ask your assistant to adjust your next session.",
    href: "https://simplemuscle.ai",
    accent: "indigo",
    icon: "/products/simple-muscle-icon.png",
    screenshot: "/products/simple-muscle-launch.jpg",
    imageAlt: "Simple Muscle workout plan, set logger, and Apple Watch controls",
  },
  {
    name: "Simple Unmark",
    label: "AI text cleanup",
    description: "Strip invisible characters and rephrase text to reduce statistical watermark patterns. Private mode keeps the input and output out of the database and analytics.",
    href: "https://simpleunmark.com",
    accent: "teal",
    icon: "/products/simple-unmark-icon.png",
    screenshot: "/products/simple-unmark-launch.jpg",
    imageAlt: "Original and rewritten text side by side in Simple Unmark",
  },
  {
    name: "Simple Listen",
    label: "Personal podcasts",
    description: "Turn articles, newsletters, and long AI answers into narrated episodes in your private feed. Listen in the podcast app you already use.",
    href: "https://simplelisten.com",
    accent: "orange",
    icon: "/products/simple-listen-icon.png",
    screenshot: "/products/simple-listen-launch.jpg",
    imageAlt: "A Simple Listen feed playing in Apple Podcasts",
  },
  {
    name: "Leoline",
    label: "Stories for kids",
    description: "Kids tell Leoline what they want to hear. The orange rabbit tells a story aloud, using the age, interests, and story rules their parents choose.",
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
      "Creafex Lab is Vladimir Haltakov's independent software product company.",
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

          <a
            className="founder-link"
            href="https://haltakov.com"
            target="_blank"
            rel="noreferrer"
          >
            <span className="founder-link__quiet">A company by</span>
            Vladimir Haltakov
            <Arrow diagonal />
          </a>
        </header>

        <section
          className="relative grid grid-cols-1 items-start gap-6 pt-8 pb-11 min-[620px]:gap-7 min-[620px]:pt-10 min-[620px]:pb-12 min-[900px]:grid-cols-[minmax(0,1.6fr)_minmax(280px,0.6fr)] min-[900px]:items-end min-[900px]:gap-10 min-[900px]:pt-11 min-[900px]:pb-14"
          aria-labelledby="hero-title"
        >
          <Image
            className="pointer-events-none absolute top-0 right-[-120px] z-0 h-auto w-[280px] rotate-[7deg] opacity-[0.08] saturate-[0.9] min-[620px]:top-[-20px] min-[620px]:right-[-90px] min-[620px]:w-[340px] min-[620px]:opacity-[0.12] min-[900px]:top-[-56px] min-[900px]:right-[2%] min-[900px]:w-[clamp(250px,27vw,360px)]"
            src="/logo-hero.png"
            alt=""
            aria-hidden="true"
            width={1000}
            height={1187}
            priority
          />
          <div className="relative z-[1]">
            <p className="m-0 mb-[13px] flex items-center gap-2.5 font-mono text-[11px] leading-[1.2] font-semibold tracking-[0.13em] text-[#57627c] uppercase">
              <span className="size-[7px] rounded-full bg-[var(--blue)] shadow-[0_0_0_5px_rgba(36,107,253,0.1)]" />
              Independent product studio
            </p>
            <h1
              id="hero-title"
              className="m-0 max-w-[800px] font-[family-name:var(--display)] text-[clamp(36px,10vw,50px)] leading-[0.95] font-[650] tracking-[-0.072em] min-[620px]:text-[clamp(40px,5vw,70px)]"
            >
              Creafex{" "}
              <span className="bg-[linear-gradient(105deg,var(--blue)_5%,var(--violet)_78%)] bg-clip-text text-transparent">
                Lab
              </span>
            </h1>
            <a
              className="mt-[18px] inline-flex items-center gap-[11px] border-b border-[#aeb8cf] pb-[5px] text-sm font-[680] transition-[gap,border-color] duration-[180ms] ease-in-out hover:gap-4 hover:border-[var(--blue)]"
              href="#projects"
            >
              See what we&apos;re building
              <Arrow />
            </a>
          </div>

          <div
            className="pointer-events-none absolute inset-x-[-4vw] bottom-3 h-20"
            aria-hidden="true"
          >
            <span className="absolute top-[35px] left-0 z-[1] size-[7px] rounded-full border-2 border-[var(--paper)] bg-[var(--blue)] shadow-[0_0_0_1px_rgba(36,107,253,0.3)]" />
            <svg
              className="h-full w-full overflow-visible"
              viewBox="0 0 1200 146"
              preserveAspectRatio="none"
            >
              <path
                className="fill-none stroke-[var(--violet)] stroke-2 opacity-[0.28] [stroke-dasharray:2_8] [stroke-linecap:round]"
                d="M8 70C190 70 178 22 350 52S535 126 690 84s222-78 502-18"
              />
            </svg>
            <span className="absolute top-[33px] right-0 z-[1] size-[7px] rounded-full border-2 border-[var(--paper)] bg-[var(--violet)] shadow-[0_0_0_1px_rgba(36,107,253,0.3)]" />
          </div>
        </section>

        <section className="projects" id="projects" aria-labelledby="projects-title">
          <div className="section-heading">
            <p className="eyebrow">Selected projects</p>
            <h2 id="projects-title">
              Apps that make life <span>simpler</span> with AI.
            </h2>
          </div>

          <div className="project-grid">
            {projects.map((project, index) => (
              <a
                className={`project-card project-card--${project.accent}`}
                href={project.href}
                target="_blank"
                rel="noreferrer"
                key={project.name}
              >
                <div className="project-preview">
                  <Image
                    className="project-screenshot"
                    src={project.screenshot}
                    alt={project.imageAlt}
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
                      src={project.icon}
                      alt=""
                      aria-hidden="true"
                      width={24}
                      height={24}
                    />
                    <span>{project.label}</span>
                  </div>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                </div>
                <span className="project-url">
                  {project.href.replace("https://", "")}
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
            <h2 id="contact-title">Get in touch</h2>
            <p>
              Got a question, an idea, or some feedback? Message me in the chat
              on haltakov.com.
            </p>
          </div>
          <a
            className="contact-strip__link"
            href="https://haltakov.com"
            target="_blank"
            rel="noreferrer"
          >
            haltakov.com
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
