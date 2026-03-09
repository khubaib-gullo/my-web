// import React from "react";
// import { motion } from "framer-motion";
// import { Project } from "../types";
// import { X, Github, ExternalLink, Cpu, Code, Layers } from "lucide-react";

// interface ProjectModalProps {
// 	project: Project;
// 	onClose: () => void;
// }

// const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
// 	return (
// 		<div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-12 overflow-y-auto bg-[#F8F7F2]/90 backdrop-blur-md">
// 			<motion.div
// 				layoutId={`card-${project.id}`}
// 				className="relative w-full max-w-6xl bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-[#1A1A1A]/10"
// 			>
// 				<button
// 					onClick={onClose}
// 					className="absolute top-8 right-8 z-50 w-12 h-12 bg-[#1A1A1A] text-white rounded-full flex items-center justify-center hover:bg-[#FF4500] transition-colors"
// 				>
// 					<X size={20} />
// 				</button>

// 				<div className="flex flex-col md:flex-row h-full">
// 					{/* Content Left */}
// 					<div className="md:w-1/2 p-8 md:p-16 flex flex-col justify-center">
// 						<span className="text-sm font-bold text-[#FF4500] uppercase tracking-[0.3em] mb-4">
// 							{project.category}
// 						</span>
// 						<h2 className="text-5xl md:text-7xl font-bold font-heading tracking-tighter mb-8 leading-tight">
// 							{project.title}
// 						</h2>
// 						<p className="text-xl text-[#1A1A1A]/70 leading-relaxed mb-10">
// 							{project.description}
// 						</p>

// 						<div className="flex flex-wrap gap-3 mb-12">
// 							{project.tags.map((tag) => (
// 								<span
// 									key={tag}
// 									className="px-4 py-2 bg-[#F8F7F2] border border-[#1A1A1A]/5 rounded-full text-xs font-bold uppercase tracking-widest"
// 								>
// 									{tag}
// 								</span>
// 							))}
// 						</div>

// 						<div className="flex gap-4">
// 							<a
// 								href="#"
// 								className="flex-1 bg-[#1A1A1A] text-white py-4 px-8 rounded-full flex items-center justify-center gap-2 font-bold uppercase tracking-widest hover:bg-[#FF4500] transition-colors"
// 							>
// 								<Github size={18} /> Source Code
// 							</a>
// 							<a
// 								href="#"
// 								className="flex-1 border-2 border-[#1A1A1A] text-[#1A1A1A] py-4 px-8 rounded-full flex items-center justify-center gap-2 font-bold uppercase tracking-widest hover:bg-[#1A1A1A] hover:text-white transition-all"
// 							>
// 								<ExternalLink size={18} /> Live Demo
// 							</a>
// 						</div>
// 					</div>

// 					{/* Details Right */}
// 					<div className="md:w-1/2 bg-[#1A1A1A] p-8 md:p-16 text-white">
// 						<div className="h-full flex flex-col justify-center space-y-12">
// 							<div>
// 								<h4 className="flex items-center gap-2 text-[#FF4500] font-bold uppercase tracking-widest text-xs mb-4">
// 									<Cpu size={16} /> Technical Challenge
// 								</h4>
// 								<p className="text-white/70 text-lg italic">
// 									"How do we optimize multi-dimensional vector search for
// 									million-scale datasets without sacrificing sub-100ms latency?"
// 								</p>
// 							</div>

// 							<div>
// 								<h4 className="flex items-center gap-2 text-[#FF4500] font-bold uppercase tracking-widest text-xs mb-4">
// 									<Code size={16} /> Key Achievements
// 								</h4>
// 								<ul className="space-y-4 text-white/80">
// 									<li className="flex gap-3">
// 										<span className="w-1 h-1 bg-[#FF4500] rounded-full mt-2 shrink-0"></span>
// 										Reduced inference latency by 45% using customized
// 										quantization.
// 									</li>
// 									<li className="flex gap-3">
// 										<span className="w-1 h-1 bg-[#FF4500] rounded-full mt-2 shrink-0"></span>
// 										Architected a scalable microservices backend handling 10k+
// 										concurrent websocket connections.
// 									</li>
// 								</ul>
// 							</div>

// 							<div className="grid grid-cols-2 gap-8 pt-8 border-t border-white/10">
// 								<div>
// 									<span className="block text-[10px] text-white/40 uppercase font-bold tracking-widest mb-1">
// 										Status
// 									</span>
// 									<span className="font-heading font-bold text-xl uppercase tracking-tighter">
// 										Production
// 									</span>
// 								</div>
// 								<div>
// 									<span className="block text-[10px] text-white/40 uppercase font-bold tracking-widest mb-1">
// 										Role
// 									</span>
// 									<span className="font-heading font-bold text-xl uppercase tracking-tighter">
// 										Lead Dev
// 									</span>
// 								</div>
// 							</div>
// 						</div>
// 					</div>
// 				</div>
// 			</motion.div>
// 		</div>
// 	);
// };

// export default ProjectModal;
import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Project } from "../types";
import { X, Github, ExternalLink, Cpu, Code } from "lucide-react";

interface ProjectModalProps {
	project: Project;
	onClose: () => void;
}

const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
	return (
		<motion.div
			initial={{ opacity: 0 }}
			animate={{ opacity: 1 }}
			exit={{ opacity: 0 }}
			className="fixed inset-0 z-[100] flex items-start md:items-center justify-center p-0 md:p-12 overflow-y-auto bg-[#F8F7F2]/95 backdrop-blur-md"
		>
			<motion.div
				layoutId={`card-${project.id}`}
				className="relative w-full max-w-6xl min-h-screen md:min-h-0 bg-white md:rounded-[3rem] shadow-2xl overflow-hidden border border-[#1A1A1A]/10"
			>
				{/* Sticky/Fixed Close Button for Mobile Accessibility */}
				<button
					onClick={onClose}
					className="fixed md:absolute top-6 right-6 z-[110] w-12 h-12 bg-[#1A1A1A] text-white rounded-full flex items-center justify-center hover:bg-[#FF4500] transition-colors shadow-lg"
					aria-label="Close modal"
				>
					<X size={24} />
				</button>

				<div className="flex flex-col md:flex-row h-full">
					{/* Content Left (Top on Mobile) */}
					<div className="w-full md:w-1/2 p-6 pt-20 md:p-16 flex flex-col justify-center">
						<span className="text-[10px] md:text-sm font-bold text-[#FF4500] uppercase tracking-[0.2em] mb-4">
							{project.category}
						</span>
						<h2 className="text-4xl md:text-7xl font-bold font-heading tracking-tighter mb-6 leading-tight text-[#1A1A1A]">
							{project.title}
						</h2>
						<p className="text-lg md:text-xl text-[#1A1A1A]/70 leading-relaxed mb-8">
							{project.description}
						</p>

						<div className="flex flex-wrap gap-2 md:gap-3 mb-10">
							{project.tags.map((tag) => (
								<span
									key={tag}
									className="px-3 py-1.5 bg-[#F8F7F2] border border-[#1A1A1A]/5 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-widest"
								>
									{tag}
								</span>
							))}
						</div>

						{/* Sticky/Fixed Bottom Actions on Mobile for better reach */}
						<div className="flex flex-col sm:flex-row gap-3 mt-auto md:mt-0">
							<a
								href={project.sourceLink}
								className="flex-1 bg-[#1A1A1A] text-white py-4 px-8 rounded-2xl md:rounded-full flex items-center justify-center gap-2 font-bold uppercase tracking-widest text-sm hover:bg-[#FF4500] transition-colors"
							>
								<Github size={18} /> Source
							</a>
							<a
								href={project.demoLink}
								className="flex-1 border-2 border-[#1A1A1A] text-[#1A1A1A] py-4 px-8 rounded-2xl md:rounded-full flex items-center justify-center gap-2 font-bold uppercase tracking-widest text-sm hover:bg-[#1A1A1A] hover:text-white transition-all"
							>
								<ExternalLink size={18} /> Live Demo
							</a>
						</div>
					</div>

					{/* Details Right (Bottom on Mobile) */}
					<div className="w-full md:w-1/2 bg-[#1A1A1A] p-8 md:p-16 text-white">
						<div className="h-full flex flex-col justify-center space-y-10 md:space-y-12">
							<div>
								<h4 className="flex items-center gap-2 text-[#FF4500] font-bold uppercase tracking-widest text-[10px] mb-4">
									<Cpu size={14} /> Technical Challenge
								</h4>
								<p className="text-white/70 text-base md:text-lg italic leading-relaxed">
									"How do we optimize multi-dimensional vector search for
									million-scale datasets without sacrificing sub-100ms latency?"
								</p>
							</div>

							<div>
								<h4 className="flex items-center gap-2 text-[#FF4500] font-bold uppercase tracking-widest text-[10px] mb-4">
									<Code size={14} /> Key Achievements
								</h4>
								<ul className="space-y-4 text-white/80 text-sm md:text-base">
									<li className="flex gap-3">
										<span className="w-1.5 h-1.5 bg-[#FF4500] rounded-full mt-2 shrink-0" />
										<span>
											Reduced inference latency by 45% using customized
											quantization.
										</span>
									</li>
									<li className="flex gap-3">
										<span className="w-1.5 h-1.5 bg-[#FF4500] rounded-full mt-2 shrink-0" />
										<span>
											Architected a scalable microservices backend handling 10k+
											concurrent connections.
										</span>
									</li>
								</ul>
							</div>

							<div className="grid grid-cols-2 gap-4 md:gap-8 pt-8 border-t border-white/10">
								<div>
									<span className="block text-[10px] text-white/40 uppercase font-bold tracking-widest mb-1">
										Status
									</span>
									<span className="font-heading font-bold text-lg md:text-xl uppercase tracking-tighter">
										Production
									</span>
								</div>
								<div>
									<span className="block text-[10px] text-white/40 uppercase font-bold tracking-widest mb-1">
										Role
									</span>
									<span className="font-heading font-bold text-lg md:text-xl uppercase tracking-tighter">
										Lead Dev
									</span>
								</div>
							</div>
						</div>
					</div>
				</div>
			</motion.div>
		</motion.div>
	);
};

export default ProjectModal;
