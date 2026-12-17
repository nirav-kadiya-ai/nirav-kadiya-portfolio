"use client";
import { motion } from "framer-motion";
import {
	ArrowUpRight,
	Award,
	BrainCircuit,
	BriefcaseBusiness,
	Check,
	Code2,
	ExternalLink,
	Linkedin,
	Mail,
	Menu,
	Search,
	ShoppingCart,
	Sparkles,
	X,
	type LucideIcon,
} from "lucide-react";
import { useState } from "react";
import { profile } from "@/data/profile";
import { projects, otherProjects } from "@/data/projects";

const fade = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.65 } } };

const commerceFeatures: Array<[string, string, LucideIcon]> = [
	['Commerce', 'Magento / Adobe', ShoppingCart],
	['Engineering', 'Backend / APIs', Code2],
	['Discovery', 'Search / Algolia', Search],
	['Next', 'AI / Automation', BrainCircuit],
];

export default function Portfolio() {
	const [menu, setMenu] = useState(false);
	const [all, setAll] = useState(false);

	return (
		<main className="min-h-screen overflow-hidden">
			<div className="fixed inset-0 -z-10 grid-bg" />

			<nav className="fixed left-0 right-0 top-0 z-50 border-b border-white/5 bg-[#07070a]/80 backdrop-blur-xl">
				<div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
					<a href="#home" className="font-semibold">
						Nirav Kadiya<span className="text-violet-300"></span>
					</a>
					<div className="hidden gap-7 text-sm text-zinc-400 md:flex">
						{['Work', 'Experience', 'About', 'Contact'].map((x) => (
							<a key={x} className="hover:text-white" href={'#' + x.toLowerCase()}>
								{x}
							</a>
						))}
					</div>
					<a href="#contact" className="hidden rounded-full border border-white/10 px-4 py-2 text-sm md:block">
						Let&apos;s talk
					</a>
					<button onClick={() => setMenu(!menu)} className="md:hidden">
						{menu ? <X /> : <Menu />}
					</button>
				</div>

				{menu && (
					<div className="border-t border-white/5 px-5 py-4 md:hidden">
						{['Work', 'Experience', 'About', 'Contact'].map((x) => (
							<a onClick={() => setMenu(false)} key={x} className="block py-3 text-zinc-300" href={'#' + x.toLowerCase()}>
								{x}
							</a>
						))}
					</div>
				)}
			</nav>

			<section id="home" className="mx-auto grid min-h-screen max-w-6xl items-center gap-14 px-5 pb-20 pt-32 lg:grid-cols-[1.08fr_.92fr]">
				<motion.div initial="hidden" animate="show" variants={fade}>
					<div className="mb-6 inline-flex rounded-full border border-violet-400/20 bg-violet-400/5 px-3 py-1.5 text-xs font-medium text-violet-200">
						AI COMMERCE • AUTOMATION • ENGINEERING
					</div>
					<h1 className="max-w-4xl text-5xl font-semibold leading-[1.03] tracking-[-.045em] sm:text-6xl lg:text-7xl">
						Building <span className="gradient-text">commerce systems</span> that scale.
					</h1>
					<p className="mt-7 max-w-2xl text-lg leading-8 text-zinc-400">{profile.summary}</p>
					<div className="mt-9 flex flex-wrap gap-3">
						<a href="#work" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-black">
							Explore my work <ArrowUpRight size={16} />
						</a>
						<a href="#contact" className="rounded-full border border-white/10 px-5 py-3 text-sm font-semibold">Work with me</a>
					</div>
					<div className="mt-12 flex flex-wrap gap-2 text-xs text-zinc-500">
						{['14+ years', 'Magento / Adobe Commerce', 'Tech Lead', 'AI & Automation', 'Ahmedabad'].map((t) => (
							<span key={t} className="rounded-full border border-white/8 px-3 py-1.5">{t}</span>
						))}
					</div>
				</motion.div>

				<motion.div initial={{ opacity: 0, scale: .95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .8 }} className="relative mx-auto w-full max-w-md">
					<div className="absolute -inset-10 rounded-full bg-violet-500/10 blur-3xl" />
					<div className="glass glow relative rounded-3xl p-6">
						<div className="mb-7 flex justify-between text-xs text-zinc-500">
							<span>COMMERCE ENGINEERING</span>
							<span className="text-emerald-300">● CURRENT</span>
						</div>

						{commerceFeatures.map(([a, b, I], i) => {
							const Icon = I;
							return (
								<motion.div key={String(a)} animate={{ x: [0, 4, 0] }} transition={{ repeat: Infinity, duration: 3, delay: i * .2 }} className="mb-3 flex items-center gap-3 rounded-2xl border border-white/8 bg-white/[.025] p-4">
									<span className="grid h-9 w-9 place-items-center rounded-xl bg-white/5 text-violet-300"><Icon size={16} /></span>
									<div className="flex-1">
										<div className="text-sm">{a}</div>
										<div className="text-xs text-zinc-500">Focus</div>
									</div>
									<span className="text-xs text-zinc-400">{String(b)}</span>
								</motion.div>
							);
						})}
					</div>

					<div className="mt-6 rounded-2xl border border-cyan-300/10 bg-cyan-300/[.03] p-4 text-xs leading-6 text-zinc-400">
						Deep commerce experience, now extended into intelligent search, AI-assisted experiences and business automation.
					</div>
				</motion.div>
			</section>

			<section className="border-y border-white/5 bg-white/[.015]">
				<div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-5 py-10 sm:grid-cols-4">
					{[['14+', 'Years experience'], ['Magento', 'Core expertise'], ['VTEX', 'Commerce platform'], ['AI', 'Current direction']].map(([n, l]) => (
						<div key={l}>
							<div className="text-2xl font-semibold">{n}</div>
							<div className="mt-1 text-xs text-zinc-500">{l}</div>
						</div>
					))}
				</div>
			</section>

			<section id="work" className="mx-auto max-w-6xl px-5 py-28">
				<motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fade}>
					<p className="text-sm font-medium text-violet-300">SELECTED COMMERCE WORK</p>
					<h2 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">Real e-commerce projects.</h2>
					<p className="mt-5 max-w-2xl text-zinc-400">Selected projects from the professional history supplied in my resume, presented as concise case studies.</p>
				</motion.div>

				<div className="mt-12 grid gap-5 lg:grid-cols-3">
					{projects.filter((p, i) => all || i < 3).map((p, i) => (
						<motion.article key={p.title} initial="hidden" whileInView="show" viewport={{ once: true }} variants={fade} className="glass flex flex-col rounded-3xl p-6 transition hover:-translate-y-1 hover:border-violet-300/20">
							<div className="flex justify-between">
								<span className="text-xs text-zinc-600">0{i + 1}</span>
								<BriefcaseBusiness size={18} className="text-violet-300" />
							</div>

							<div className="mt-12">
								<h3 className="text-xl font-semibold">{p.title}</h3>
								<p className="mt-2 text-sm text-violet-200/70">{p.subtitle}</p>
								<p className="mt-3 text-sm leading-6 text-zinc-400">{p.description}</p>
							</div>

							<div className="mt-5 flex flex-wrap gap-2">{p.tags.map(t => <span key={t} className="rounded-full bg-white/5 px-2.5 py-1 text-[11px] text-zinc-400">{t}</span>)}</div>

							<ul className="mt-6 space-y-2 text-xs leading-5 text-zinc-500">{p.highlights.map(h => <li key={h} className="flex gap-2"><Check size={14} className="mt-0.5 shrink-0 text-emerald-300" />{h}</li>)}</ul>

							<div className="mt-auto flex items-center justify-between pt-7">
								<span className="text-xs text-zinc-600">{p.platform} · {p.duration}</span>
								<a href={p.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm text-zinc-300">Live site <ExternalLink size={13} /></a>
							</div>
						</motion.article>
					))}
				</div>

				<button onClick={() => setAll(!all)} className="mt-8 rounded-full border border-white/10 px-5 py-3 text-sm">{all ? 'Show featured projects' : 'View more projects'}</button>

				{all && (
					<div className="mt-8 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
						{otherProjects.map(([n, p, u]) => (
							<a key={n} href={u} target="_blank" rel="noreferrer" className="flex items-center justify-between rounded-2xl border border-white/6 p-4 text-sm">
								<span>{n}<span className="ml-2 text-xs text-zinc-600">{p}</span></span>
								<ExternalLink size={13} />
							</a>
						))}
					</div>
				)}
			</section>

			<section id="experience" className="border-y border-white/5 bg-white/[.015]">
				<div className="mx-auto max-w-6xl px-5 py-28">
					<p className="text-sm font-medium text-cyan-300">EXPERIENCE</p>
					<h2 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">14+ years of e-commerce engineering.</h2>

					<div className="mt-14 border-l border-white/10 pl-6">
						<div className="relative pb-12">
							<span className="absolute -left-[31px] top-1 h-2.5 w-2.5 rounded-full bg-violet-300" />
							<div className="text-xs text-emerald-300">CURRENT</div>
							<div className="text-xs text-zinc-600">FEB 2026 — PRESENT</div>
							<h3 className="mt-2 text-xl font-semibold">Kobray</h3>
							<p className="mt-1 text-sm text-zinc-500">Tech Lead · Magento</p>
							<p className="mt-4 max-w-2xl text-sm leading-6 text-zinc-400">Client communication, technical delivery, e-commerce enhancements, production issue resolution, code quality and team training.</p>
						</div>

                        <div className="relative pb-12">
							<span className="absolute -left-[31px] top-1 h-2.5 w-2.5 rounded-full bg-white/30" />
							<div className="text-xs text-zinc-600">JUL 2025 — FEB 2026</div>
							<h3 className="mt-2 text-xl font-semibold">Iksula Services Pvt. Ltd.</h3>
							<p className="mt-1 text-sm text-zinc-500">Tech Lead · Magento</p>
							<p className="mt-4 max-w-2xl text-sm leading-6 text-zinc-400">Client collaboration, technical execution, e-commerce enhancements, production issue management, coding standards, and team mentoring.</p>
						</div>

						<div className="relative pb-12">
							<span className="absolute -left-[31px] top-1 h-2.5 w-2.5 rounded-full bg-white/30" />
							<div className="text-xs text-zinc-600">AUG 2021 — JUL 2025</div>
							<h3 className="mt-2 text-xl font-semibold">Tech Mahindra</h3>
							<p className="mt-1 text-sm text-zinc-500">Sr. Software Engineer · Magento</p>
							<p className="mt-4 max-w-2xl text-sm leading-6 text-zinc-400">Client engagement, technical solutions, e-commerce improvements, production issue resolution, code quality assurance, and team knowledge sharing.</p>
						</div>

						<div className="relative pb-12">
							<span className="absolute -left-[31px] top-1 h-2.5 w-2.5 rounded-full bg-white/30" />
							<div className="text-xs text-zinc-600">SEP 2011 — AUG 2021</div>
							<h3 className="mt-2 text-xl font-semibold">Krish Technolabs</h3>
							<p className="mt-1 text-sm text-zinc-500">Sr. Software Developer · Magento</p>
							<p className="mt-4 max-w-2xl text-sm leading-6 text-zinc-400">Magento websites and modules, client communication, integrations, maintenance, performance, SEO and project coordination.</p>
						</div>
					</div>
				</div>
			</section>

			<section id="about" className="mx-auto max-w-6xl px-5 py-28">
				<div className="grid gap-14 lg:grid-cols-[.8fr_1.2fr]">
					<div>
						<p className="text-sm font-medium text-violet-300">ABOUT</p>
						<h2 className="mt-3 text-4xl font-semibold tracking-tight">Commerce expertise.<br />Modern direction.</h2>
					</div>
					<div className="text-lg leading-8 text-zinc-400">
						<p>I&apos;m Nirav Kadiya, an Adobe Commerce-certified software engineer and technology leader with 14+ years of professional e-commerce experience.</p>
						<p className="mt-5">My foundation is Magento / Adobe Commerce, backend development, integrations, multi-store architecture, performance and production support. I&apos;ve also worked with VTEX / Node.js and third-party commerce integrations.</p>
						<p className="mt-5">My current direction is AI-powered commerce and automation — applying modern AI capabilities to the domain I know deeply.</p>
					</div>
				</div>
			</section>

			<section className="border-y border-white/5 bg-white/[.015]">
				<div className="mx-auto max-w-6xl px-5 py-28">
					<div className="grid gap-5 lg:grid-cols-3">
						<div className="glass rounded-3xl p-6">
							<Award className="text-violet-300" />
							<h3 className="mt-7 font-semibold">Adobe certifications</h3>
							{profile.certifications.map(x => <div key={x} className="mt-4 flex gap-2 text-sm text-zinc-400"><Check size={15} className="text-emerald-300" />{x}</div>)}
						</div>

						<div className="glass rounded-3xl p-6">
							<Sparkles className="text-cyan-300" />
							<h3 className="mt-7 font-semibold">Recent Adobe learning</h3>
							{profile.recentLearning.map(x => <div key={x} className="mt-4 flex gap-2 text-sm text-zinc-400"><Check size={15} className="text-cyan-300" />{x}</div>)}
						</div>

						<div className="glass rounded-3xl p-6">
							<Code2 className="text-fuchsia-300" />
							<h3 className="mt-7 font-semibold">Technical foundation</h3>
							<div className="mt-4 flex flex-wrap gap-2">{profile.skills.map(x => <span key={x} className="rounded-full bg-white/5 px-3 py-1.5 text-xs text-zinc-400">{x}</span>)}</div>
						</div>
					</div>
				</div>
			</section>

			<section id="contact" className="mx-auto max-w-6xl px-5 py-28">
				<div className="relative overflow-hidden rounded-[2rem] border border-violet-300/15 bg-gradient-to-br from-violet-500/10 via-transparent to-cyan-400/5 p-8 sm:p-14">
					<p className="text-sm font-medium text-violet-300">LET&apos;S CONNECT</p>
					<h2 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">Let&apos;s build better commerce.</h2>
					<p className="mt-6 max-w-2xl text-zinc-400">For Magento / Adobe Commerce engineering, technical leadership, AI-powered commerce or automation conversations.</p>

					<div className="mt-9 flex flex-wrap gap-3">
						<a href={'mailto:' + profile.email} className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-black"><Mail size={16} />Email me</a>
						<a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-3 text-sm font-semibold"><Linkedin size={16} />LinkedIn</a>
					</div>

					<div className="mt-7 text-xs text-zinc-600">{profile.location}</div>
				</div>
			</section>

			<footer className="border-t border-white/5">
				<div className="mx-auto max-w-6xl px-5 py-8 text-xs text-zinc-600">© {new Date().getFullYear()} Nirav Kadiya</div>
			</footer>
		</main>
	);
}
