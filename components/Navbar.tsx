"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Navbar: React.FC = () => {
	const [isOpen, setIsOpen] = useState(false);

	const navLinks = [
		{ name: "Work", href: "#work" },
		{ name: "About", href: "#about" },
		{ name: "Contact", href: "#contact" },
	];

	return (
		<>
			<nav className="fixed top-0 left-0 w-full z-[100] flex justify-between items-center px-6 md:px-12 py-8 mix-blend-difference">
				{/* Logo */}
				<motion.div
					initial={{ opacity: 0, x: -20 }}
					animate={{ opacity: 1, x: 0 }}
					className="text-[#F8F7F2] font-bold text-2xl tracking-tighter z-[110]"
				>
					KHUBAIB.
				</motion.div>

				{/* Desktop Links */}
				<div className="hidden md:flex gap-8 text-[#F8F7F2] text-sm font-medium uppercase tracking-widest">
					{navLinks.map((link) => (
						<a
							key={link.name}
							href={link.href}
							className="hover:text-[#FF4500] transition-colors"
						>
							{link.name}
						</a>
					))}
				</div>

				{/* YOUR ORIGINAL ICON - Now with Logic */}
				<div
					className="md:hidden z-[110] w-8 h-8 flex flex-col justify-center gap-1.5 cursor-pointer"
					onClick={() => setIsOpen(!isOpen)}
				>
					{/* Top Line (Full Width) */}
					<motion.div
						animate={
							isOpen
								? { rotate: 45, y: 4, width: "100%" }
								: { rotate: 0, y: 0, width: "100%" }
						}
						className="h-0.5 bg-white transition-all duration-300"
					/>
					{/* Bottom Line (2/3 Width, Right Aligned) */}
					<motion.div
						animate={
							isOpen
								? { rotate: -45, y: -4, width: "100%" }
								: { rotate: 0, y: 0, width: "66.6%" }
						}
						className="h-0.5 bg-white self-end transition-all duration-300"
					/>
				</div>
			</nav>

			{/* Fullscreen Mobile Menu Overlay */}
			<AnimatePresence>
				{isOpen && (
					<motion.div
						initial={{ clipPath: "circle(0% at 90% 10%)" }}
						animate={{ clipPath: "circle(150% at 90% 10%)" }}
						exit={{ clipPath: "circle(0% at 90% 10%)" }}
						transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
						className="fixed inset-0 bg-[#1A1A1A] z-[90] flex flex-col items-center justify-center"
					>
						<div className="flex flex-col gap-8 text-center">
							{navLinks.map((link, i) => (
								<motion.a
									initial={{ opacity: 0, y: 20 }}
									animate={{ opacity: 1, y: 0 }}
									transition={{ delay: 0.4 + i * 0.1 }}
									key={link.name}
									href={link.href}
									onClick={() => setIsOpen(false)}
									className="text-[#F8F7F2] text-5xl font-bold tracking-tighter hover:text-[#FF4500]"
								>
									{link.name}
								</motion.a>
							))}
						</div>
					</motion.div>
				)}
			</AnimatePresence>
		</>
	);
};

export default Navbar;
