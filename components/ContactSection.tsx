import React from "react";
import { motion } from "framer-motion";
import { Mail, MessageCircle, ArrowRight } from "lucide-react";

const ContactSection: React.FC = () => {
	return (
		<section id="contact" className="py-24 md:py-48 px-4 md:px-8 bg-[#F8F7F2]">
			<div className="container mx-auto">
				<div className="bg-[#1A1A1A] rounded-[4rem] p-8 md:p-24 overflow-hidden relative">
					{/* Animated background element */}
					<motion.div
						animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
						transition={{ duration: 10, repeat: Infinity }}
						className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#FF4500] rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2"
					></motion.div>

					<div className="relative z-10 max-w-4xl">
						<h2 className="text-5xl md:text-8xl font-bold font-heading text-white tracking-tighter leading-none mb-12">
							HAVE A PROJECT <br />{" "}
							<span className="text-[#FF4500]">IN MIND?</span>
						</h2>

						<p className="text-xl md:text-2xl text-white/60 mb-16 max-w-2xl">
							Let's collaborate to build something that pushes the boundaries of
							technology. Whether it's a complex AI integration or a scalable
							web platform.
						</p>

						<div className="flex flex-col md:flex-row gap-6">
							<motion.a
								href="mailto:gullokhubaib@gmail.com"
								whileHover={{ scale: 1.02 }}
								whileTap={{ scale: 0.98 }}
								className="group flex-1 bg-white text-[#1A1A1A] p-8 rounded-3xl flex items-center justify-between hover:bg-[#FF4500] hover:text-white transition-all duration-300"
							>
								<div>
									<Mail className="mb-4" size={32} />
									<span className="block text-2xl font-heading font-bold uppercase tracking-tighter">
										Email Me
									</span>
									<span className="opacity-60 text-sm">
										gullokhubaib@gmail.com
									</span>
								</div>
								<div className="w-12 h-12 rounded-full border border-black/10 flex items-center justify-center group-hover:border-white/20">
									<ArrowRight />
								</div>
							</motion.a>

							<motion.a
								href="https://wa.me/+923416429260"
								whileHover={{ scale: 1.02 }}
								whileTap={{ scale: 0.98 }}
								className="group flex-1 bg-[#FF4500] text-white p-8 rounded-3xl flex items-center justify-between hover:bg-[#1A1A1A] transition-all duration-300"
							>
								<div>
									<MessageCircle className="mb-4" size={32} />
									<span className="block text-2xl font-heading font-bold uppercase tracking-tighter">
										WhatsApp
									</span>
									<span className="opacity-80 text-sm">Available for chat</span>
								</div>
								<div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center">
									<ArrowRight />
								</div>
							</motion.a>
						</div>
					</div>

					<div className="mt-24 flex flex-col md:flex-row justify-between items-center gap-8 border-t border-white/10 pt-12 relative z-10">
						<div className="flex gap-8 text-white/60 text-sm font-bold uppercase tracking-widest">
							<a
								href="https://github.com/khubaib-gullo/"
								className="hover:text-white transition-colors"
							>
								GitHub
							</a>
							<a
								href="https://www.linkedin.com/in/khubaibgullo/"
								className="hover:text-white transition-colors"
							>
								LinkedIn
							</a>
							<a href="#" className="hover:text-white transition-colors">
								Twitter
							</a>
						</div>
						<div className="text-white/40 text-xs uppercase tracking-widest font-bold">
							Based in Lahore • Working Globally
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default ContactSection;
