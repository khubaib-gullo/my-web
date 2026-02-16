import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const Hero: React.FC = () => {
	const { scrollY } = useScroll();
	const xTranslate = useTransform(scrollY, [0, 1000], [0, -400]);
	const xTranslateReverse = useTransform(scrollY, [0, 1000], [0, 400]);

	return (
		// Changed h-[90vh] to min-h-screen
		// Increased pt-20 to pt-32 to clear the large padding of your navbar
		<section className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-32 pb-20">
			{/* Background kinetic text - Adjusted top to account for offset */}
			<div className="absolute top-1/2 left-0 w-full -translate-y-1/2 pointer-events-none opacity-5 select-none space-y-4">
				<motion.div
					style={{ x: xTranslate }}
					className="whitespace-nowrap text-[20vw] font-black leading-none"
				>
					FULL STACK AI ENGINEER • FULL STACK AI ENGINEER •
				</motion.div>
				<motion.div
					style={{ x: xTranslateReverse }}
					className="whitespace-nowrap text-[20vw] font-black leading-none"
				>
					CRAFTING ROBUST SOLUTIONS • SCALABLE ARCHITECTURE •
				</motion.div>
			</div>

			<div className="container mx-auto px-4 md:px-8 relative z-10">
				<motion.div
					initial={{ opacity: 0, y: 30 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 1, ease: "easeOut" }}
					className="max-w-7xl mx-auto" // Increased max-width for better visual hierarchy
				>
					<span className="inline-block px-3 py-1 bg-[#1A1A1A] text-[#F8F7F2] text-xs font-bold tracking-[0.2em] uppercase mb-8">
						Available for freelance & collaborations
					</span>

					<h1 className="text-6xl md:text-[8rem] lg:text-[10rem] font-bold leading-[0.85] tracking-tighter mb-12">
						MUHAMMAD <br /> <span className="text-[#FF4500]">KHUBAIB</span>
					</h1>

					<div className="flex flex-col md:flex-row md:items-end gap-10 md:gap-20">
						<p className="text-xl md:text-3xl max-w-2xl font-light leading-relaxed">
							Crafting{" "}
							<span className="font-semibold italic">robust and scalable</span>{" "}
							digital experiences by bridging the gap between high-level AI
							research and production-grade full-stack engineering.
						</p>

						<motion.div
							whileHover={{ scale: 1.1, rotate: 5 }}
							whileTap={{ scale: 0.9 }}
							className="w-32 h-32 md:w-44 md:h-44 bg-[#FF4500] rounded-full flex items-center justify-center cursor-pointer group shrink-0 shadow-2xl"
						>
							<div className="text-white text-center font-bold text-xs uppercase tracking-widest leading-tight">
								Scroll <br /> to explore
							</div>
						</motion.div>
					</div>
				</motion.div>
			</div>

			{/* Bio parallax bar */}
			<div className="absolute bottom-0 left-0 w-full bg-[#1A1A1A] py-6 overflow-hidden">
				<motion.div
					animate={{ x: [0, -1000] }}
					transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
					className="flex whitespace-nowrap gap-12 text-white font-medium uppercase text-sm tracking-[0.3em]"
				>
					{[...Array(10)].map((_, i) => (
						<span key={i} className="flex items-center gap-12">
							<span>TypeScript Expert</span>
							<span className="w-2 h-2 bg-[#FF4500] rotate-45"></span>
							<span>AI Implementation Specialist</span>
							<span className="w-2 h-2 bg-[#FF4500] rotate-45"></span>
							<span>System Architect</span>
							<span className="w-2 h-2 bg-[#FF4500] rotate-45"></span>
						</span>
					))}
				</motion.div>
			</div>
		</section>
	);
};

export default Hero;
