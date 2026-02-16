import React, { useEffect, useRef, useState } from "react";
import Lenis from "@studio-freight/lenis";
import {
	motion,
	useScroll,
	useTransform,
	AnimatePresence,
} from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import BentoGrid from "./components/BentoGrid";
import ContactSection from "./components/ContactSection";
import ProjectModal from "./components/ProjectModal";
import { Project } from "./types";
import { COLORS } from "./constants";

const App: React.FC = () => {
	const [selectedProject, setSelectedProject] = useState<Project | null>(null);
	const scrollRef = useRef<HTMLDivElement>(null);

	// Initialize Lenis Smooth Scroll
	useEffect(() => {
		const lenis = new Lenis({
			duration: 1.2,
			easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
			orientation: "vertical",
			gestureOrientation: "vertical",
			smoothWheel: true,
			wheelMultiplier: 1,
			touchMultiplier: 2,
			infinite: false,
		});

		function raf(time: number) {
			lenis.raf(time);
			requestAnimationFrame(raf);
		}

		requestAnimationFrame(raf);

		return () => {
			lenis.destroy();
		};
	}, []);

	return (
		<div className="min-h-screen bg-[#F8F7F2] text-[#1A1A1A] selection:bg-[#FF4500] selection:text-white overflow-hidden">
			<Navbar />

			<main className="relative z-10">
				<Hero />

				<div className="container mx-auto px-4 md:px-8 py-24">
					<motion.div
						initial={{ opacity: 0, y: 50 }}
						whileInView={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.8, ease: "easeOut" }}
						viewport={{ once: true }}
						className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6"
					>
						<div>
							<h2 className="text-5xl md:text-7xl font-bold font-heading leading-none tracking-tighter">
								SELECTED <br /> <span className="text-[#FF4500]">WORKS</span>
							</h2>
						</div>
						<p className="max-w-md text-lg opacity-70">
							A curated collection of full-stack applications and AI models
							designed to solve complex business problems.
						</p>
					</motion.div>

					<BentoGrid
						onProjectClick={(project) => setSelectedProject(project)}
					/>
				</div>

				<ContactSection />
			</main>

			<AnimatePresence>
				{selectedProject && (
					<ProjectModal
						project={selectedProject}
						onClose={() => setSelectedProject(null)}
					/>
				)}
			</AnimatePresence>

			<footer className="py-12 px-8 border-t border-[#1A1A1A]/10 text-center opacity-50 text-sm">
				<p>
					© {new Date().getFullYear()} Muhammad Khubaib. Built with focus and
					precision.
				</p>
			</footer>
		</div>
	);
};

export default App;
