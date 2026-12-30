import React, { useState, lazy, Suspense } from "react";
import { createRoot } from "react-dom/client";
import {
	ArrowDownRight,
	ArrowUpRight,
	Menu,
	X,
	MoveUpRight,
	Plus,
} from "lucide-react";
const PdfReader = lazy(() => import("./PdfReader.jsx"));
import media from "./media.json";
import "@fontsource/dm-sans/latin-400.css";
import "@fontsource/dm-sans/latin-500.css";
import "@fontsource/dm-sans/latin-600.css";
import "@fontsource/dm-sans/latin-700.css";
import "@fontsource/dm-mono/latin-400.css";
import "@fontsource/dm-mono/latin-500.css";
import "@fontsource/playfair-display/latin-500.css";
import "@fontsource/playfair-display/latin-600.css";
import "@fontsource/playfair-display/latin-500-italic.css";
import "@fontsource/playfair-display/latin-600-italic.css";
import "./styles.css";

// Covers: put each image in /public/covers/ with the file name below.
const projects = [
	{
		id: "01",
		cover: "/covers/01-dhatu.jpg",
		pdf: "/papers/dhatu-brand-design.pdf",
		title: "Dhatu — Brand Identity",
		type: "Craft · Packaging · Visual System",
		year: "2026",
		category: "Branding",
		tone: "ochre",
		number: "01",
		description:
			"A brand identity for Dhatu spanning craft, packaging and a complete visual system.",
	},
	{
		id: "02",
		cover: "/covers/02-tessellation.jpg",
		pdf: "/papers/02-tessellation.pdf",
		title: "Tessellation & Spatial Design",
		type: "Mythology · Pattern · Surface Design",
		year: "2025",
		category: "Surface design",
		tone: "blue",
		number: "02",
		description:
			"Pattern and surface design drawing on mythology, explored through tessellation and space.",
	},
	{
		id: "03",
		cover: "/covers/03-cross-pollination.jpg",
		pdf: "/papers/03-cross-pollination.pdf",
		title: "Cross-Pollination — Craft Resilience",
		type: "Product Innovation · System Design · Business Strategy",
		year: "2026",
		category: "Strategy",
		tone: "pink",
		number: "03",
		description:
			"Building resilience for craft through product innovation, system design and business strategy.",
	},
	{
		id: "04",
		cover: "/covers/04-talapatra-chitra.jpg",
		pdf: "/papers/04-talapatra-chitra.pdf",
		title: "Talapatra Chitra — Craft Revival",
		type: "Heritage · Material Innovation · Sustainable Design",
		year: "2021",
		category: "Craft",
		tone: "green",
		number: "04",
		description:
			"Reviving the palm-leaf craft of Talapatra Chitra through material innovation and sustainable design.",
	},
	{
		id: "05",
		cover: "/covers/05-pehchaan.jpg",
		pdf: "/papers/05-pehchaan.pdf",
		title: "Pehchaan — Shared-Device Experience Design",
		type: "UX Research · Interaction Design · Digital Privacy",
		year: "2026",
		category: "UX",
		tone: "lavender",
		number: "05",
		description:
			"Designing for privacy and identity on devices shared between many people.",
	},
	{
		id: "06",
		cover: "/covers/07-uncast.jpg",
		flipbook: "/papers/07-uncast.html",
		title: "UNCAST — The Trend Forecast",
		type: "Graphic Design · AI-Assisted Visualisation · Editorial Design",
		year: "",
		category: "Graphic Design",
		tone: "blue",
		number: "06",
		description:
			"UNCAST — The Trend Forecast. Graphic Design, AI-Assisted Visualisation and Editorial Design.",
	},
	{
		id: "07",
		cover: "/covers/08-sanctuary.jpg",
		pdf: "/papers/08-sanctuary.pdf",
		title: "Sanctuary — Sensory Installation",
		type: "UX Research · Experience Design · Emotional Well-being",
		year: "",
		category: "Experience Design",
		tone: "green",
		number: "07",
		description:
			"Sanctuary — Sensory Installation. UX Research, Experience Design and Emotional Well-being.",
	},
	{
		id: "08",
		cover: "/covers/09-cardinal.jpg",
		pdf: "/papers/09-cardinal.pdf",
		title: "Cardinal — The Wearable Typeface",
		type: "Typography · Jewelry Design · AI-Assisted Campaign Visualization",
		year: "",
		category: "Jewelry Design",
		tone: "ochre",
		number: "08",
		description:
			"A collection of statement pendants and earrings inspired by the Cardinal typeface, turning letterforms into wearable jewelry.",
	},
	{
		id: "09",
		cover: "/covers/10-aranya.jpg",
		pdf: "/papers/10-aranya.pdf",
		title: "ARANYA — The Modular Jewelry Collection",
		type: "Trend Research · Jewelry Design · AI-Assisted Visualization",
		year: "2026",
		category: "Jewelry Design",
		tone: "yellow",
		number: "09",
		description:
			"A modular silver jewelry collection for GAHANE, reinterpreting Persian–Bengal visual heritage through contemporary jewelry.",
	},
	{
		id: "10",
		cover: "/covers/06-industry-projects.jpg",
		pdf: "/papers/06-industry-projects.pdf",
		title: "Industry Works — Design Across Disciplines",
		type: "Product Design · Fashion · Craft & Brand Development",
		year: "2021–25",
		category: "Industry",
		tone: "yellow",
		number: "10",
		description:
			"Industry work for Duet Luxury, Dev R Nil, Biswa Bangla and Gahane — luxury accessories, apparel, craft revival, brand collateral and jewellery.",
	},
];

// Serve the resized WebP covers made by `npm run optimize`; a cover that has none
// yet falls back to the original file. Wide covers are cropped to the card height,
// so the width the browser needs depends on the image ratio.
function coverSources(cover) {
	const m = media.covers[cover];
	if (!m) return { src: cover };
	const base = cover.replace("/covers/", "/covers/web/").replace(/\.\w+$/, "");
	const phone = Math.round(Math.max(84, 105 * m.ratio));
	const desktop = Math.round(Math.max(40, 37 * m.ratio));
	return {
		src: `${base}-${m.widths[1] ?? m.widths[0]}.webp`,
		srcSet: m.widths.map((w) => `${base}-${w}.webp ${w}w`).join(", "),
		sizes: `(max-width:700px) ${phone}vw, ${desktop}vw`,
	};
}

function ProjectCard({ p, i, onOpen }) {
	const [coverOk, setCoverOk] = useState(true);
	return (
		<button
			className={`project-card ${i % 2 === 1 ? "offset" : ""}`}
			onClick={() => onOpen({ ...p, total: projects.length })}
		>
			<div className={`project-image ${p.tone}`}>
				{coverOk && (
					<img
						loading="lazy"
						decoding="async"
						{...coverSources(p.cover)}
						alt={`${p.title} cover`}
						onError={() => setCoverOk(false)}
					/>
				)}
				<span className="project-index">
					{p.id} / {String(projects.length).padStart(2, "0")}
				</span>
				<span className="project-open">
					<ArrowUpRight size={21} />
				</span>
			</div>
			<div className="project-meta">
				<div>
					<h3>{p.title}</h3>
					<p>{p.type}</p>
				</div>
				{p.year && <span className="project-year">{p.year}</span>}
			</div>
		</button>
	);
}

// Profile photo — set from code. Drop your image in /public and point this at it.
// The next entries are fallbacks tried in order if the first file is missing.
const PROFILE_PHOTOS = ["/profile.jpg", "/profile.png", "/profile.webp"];

function HeroPortrait() {
	const [idx, setIdx] = useState(0);
	const [loaded, setLoaded] = useState(false);
	const src = idx < PROFILE_PHOTOS.length ? PROFILE_PHOTOS[idx] : null;
	return (
		<div className={`portrait ${loaded ? "has-photo" : ""}`}>
			{src && (
				<img
					className="portrait-img"
					src={src}
					fetchPriority="high"
					alt="Portrait of Debanjan Sinha"
					onLoad={() => setLoaded(true)}
					onError={() => {
						setLoaded(false);
						setIdx((i) => i + 1);
					}}
					style={{ opacity: loaded ? 1 : 0 }}
				/>
			)}
			{!loaded && (
				<div className="portrait-placeholder" aria-hidden="true">
					DS
				</div>
			)}
		</div>
	);
}

function App() {
	const [menuOpen, setMenuOpen] = useState(false);
	const [active, setActive] = useState("All");
	const [selected, setSelected] = useState(null);
	const [emailCopied, setEmailCopied] = useState(false);
	const filters = ["All", ...new Set(projects.map((p) => p.category))];
	const visible =
		active === "All"
			? projects
			: projects.filter((p) => p.category === active);
	const closeMenu = () => setMenuOpen(false);
	const copyEmail = async () => {
		try {
			await navigator.clipboard.writeText("sinhadebanjan77@gmail.com");
			setEmailCopied(true);
			setTimeout(() => setEmailCopied(false), 1800);
		} catch {
			window.location.href = "mailto:sinhadebanjan77@gmail.com";
		}
	};
	return (
		<div className="site-shell">
			<header className="topbar">
				<a className="wordmark" href="#top" onClick={closeMenu}>
					DS<span>®</span>
				</a>
				<span className="top-note">DESIGNER / THINKER / MAKER</span>
				<nav className={menuOpen ? "nav nav-open" : "nav"}>
					<a href="#work" onClick={closeMenu}>
						Work <span>01</span>
					</a>
					<a href="#about" onClick={closeMenu}>
						About <span>02</span>
					</a>
					<a href="#contact" onClick={closeMenu}>
						Contact <span>03</span>
					</a>
				</nav>
				<button
					className="menu-toggle"
					onClick={() => setMenuOpen(!menuOpen)}
					aria-label="Toggle navigation"
				>
					{menuOpen ? <X size={20} /> : <Menu size={20} />}
				</button>
			</header>
			<main id="top">
				<section className="hero section-pad">
					<HeroPortrait />
					<div className="hero-kicker">
						<span className="dot" /> AVAILABLE FOR SELECT PROJECTS{" "}
					</div>
					<h1>
						Designing
						<br />
						with <em>intent.</em>
					</h1>
					<div className="hero-bottom">
						<p className="hero-intro">
							I’m <strong>Debanjan Sinha</strong> — a visual
							communication designer exploring the space between
							ideas, images and experiences.
						</p>
						<a
							className="round-link"
							href="#work"
							aria-label="Scroll to selected work"
						>
							<ArrowDownRight size={25} />
						</a>
						<div className="hero-location">
							<span>BASED IN INDIA</span>
							<br />
							M.DES · IIT HYDERABAD
						</div>
					</div>
					<div className="hero-rule" />
				</section>
				<section className="work-section section-pad" id="work">
					<div className="section-heading">
						<div>
							<span className="eyebrow">01 / SELECTED WORK</span>
							<h2>
								A few things
								<br />
								<em>made with meaning.</em>
							</h2>
						</div>
						<p className="section-aside">
							A collection of explorations, questions
							<br />
							and visual outcomes from 2021–26.
						</p>
					</div>
					<div className="filter-row" aria-label="Filter projects">
						{filters.map((f) => (
							<button
								key={f}
								onClick={() => setActive(f)}
								className={
									active === f ? "filter active" : "filter"
								}
							>
								{f}
							</button>
						))}
					</div>
					<div className="project-grid">
						{visible.map((p, i) => (
							<ProjectCard
								key={p.id}
								p={p}
								i={i}
								onOpen={setSelected}
							/>
						))}
					</div>
					<div className="work-foot">
						<span>
							SHOWING {String(visible.length).padStart(2, "0")}{" "}
							PROJECTS
						</span>
						<span>
							MORE EXPERIMENTS IN PROGRESS <Plus size={13} />
						</span>
					</div>
				</section>
				<section className="about-section section-pad" id="about">
					<div className="about-top">
						<span className="eyebrow">02 / A LITTLE ABOUT ME</span>
						<span className="about-stamp">
							CURIOUS
							<br />
							BY NATURE
							<br />
							<b>✳</b>
						</span>
					</div>
					<div className="about-grid">
						<h2>
							Curiosity is
							<br />
							my favourite
							<br />
							<em>tool.</em>
						</h2>
						<div className="about-copy">
							<p className="about-lead">
								I believe good design starts with paying
								attention — to people, to context, and to the
								little details that often go unnoticed.
							</p>
							<p>
								Currently in my final year of the Master of
								Design programme at IIT Hyderabad, I work across
								visual identity, editorial design, information
								design and digital experiences. I enjoy moving
								between research and making, finding the right
								visual language for each problem.
							</p>
							<p>
								This portfolio is a growing record of questions
								explored, ideas tested and things brought to
								life.
							</p>
							<div className="education">
								<span className="eyebrow">CURRENTLY</span>
								<div>
									<strong>Master of Design (M.Des)</strong>
									<span>
										Visual Communication · IIT Hyderabad
									</span>
									<span>2025 — 2027</span>
								</div>
							</div>
						</div>
					</div>
					<div className="about-bottom">
						<span>OBSERVE CLOSELY. MAKE THOUGHTFULLY.</span>
						<span>✳</span>
					</div>
				</section>
				<section className="approach-section section-pad">
					<span className="eyebrow">03 / WHAT I LIKE TO WORK ON</span>
					<div className="approach-list">
						{[
							"Visual identity & branding",
							"Editorial & publication design",
							"Information & data visualisation",
							"Digital experiences",
							"Art direction & image making",
						].map((x, i) => (
							<div className="approach-item" key={x}>
								<span>0{i + 1}</span>
								<h3>{x}</h3>
								<ArrowUpRight size={20} />
							</div>
						))}
					</div>
				</section>
				<section className="contact-section section-pad" id="contact">
					<div className="contact-kicker">
						<span className="dot" /> HAVE A GOOD QUESTION OR
						PROJECT?
					</div>
					<h2>
						Let’s make
						<br />
						something <em>matter.</em>
					</h2>
					<div className="contact-bottom">
						<div>
							<span className="eyebrow">GET IN TOUCH</span>
							<button className="email-link" onClick={copyEmail}>
								{emailCopied
									? "EMAIL COPIED"
									: "sinhadebanjan77@gmail.com"}{" "}
								<ArrowUpRight size={18} />
							</button>
							<a className="phone-link" href="tel:+918100201081">
								+91 81002 01081
							</a>
						</div>
						<div className="social-links">
							<a
								href="https://www.linkedin.com/in/debanjan-sinha-0b97881b9"
								target="_blank"
								rel="noreferrer"
							>
								LINKEDIN <MoveUpRight size={13} />
							</a>
							<a href="mailto:sinhadebanjan77@gmail.com">
								EMAIL <MoveUpRight size={13} />
							</a>
							<a href="tel:+918100201081">
								CALL <MoveUpRight size={13} />
							</a>
						</div>
					</div>
				</section>
			</main>
			<footer className="footer section-pad">
				<a className="wordmark" href="#top">
					DS<span>®</span>
				</a>
				<span>DESIGNED WITH CURIOSITY · © 2026</span>
				<a href="#top">BACK TO TOP ↑</a>
			</footer>
			{selected && (
				<Suspense fallback={null}>
					<PdfReader p={selected} onClose={() => setSelected(null)} />
				</Suspense>
			)}
		</div>
	);
}

createRoot(document.getElementById("root")).render(<App />);
