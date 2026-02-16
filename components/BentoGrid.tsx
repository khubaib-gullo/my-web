import React from "react";
import { motion } from "framer-motion";
import { PROJECTS } from "../constants";
import { Project } from "../types";
import ProjectTile from "./ProjectTile";

interface BentoGridProps {
	onProjectClick: (project: Project) => void;
}

const BentoGrid: React.FC<BentoGridProps> = ({ onProjectClick }) => {
	const skills = [
		{ name: "React.js / Next.js", icon: "react", level: "Expert" },
		{ name: "Node.js / Express", icon: "node", level: "Expert" },
		{ name: "TypeScript", icon: "ts", level: "Advanced" },
		{ name: "Python / Django", icon: "python", level: "Advanced" },
		{ name: "Tailwind CSS", icon: "css", level: "Expert" },
		{ name: "Firebase / MongoDB", icon: "db", level: "Intermediate" },
		{ name: "LLMs / Generative AI", icon: "ai", level: "Advanced" },
		{ name: "Docker / K8s", icon: "devops", level: "Intermediate" },
	];
	return (
		<div className="grid grid-cols-1 md:grid-cols-4 auto-rows-[300px] gap-4 md:gap-6">
			{PROJECTS.map((project, index) => (
				<ProjectTile
					key={project.id}
					project={project}
					index={index}
					onClick={() => onProjectClick(project)}
				/>
			))}

			{/* Tech Stack Bento Tile */}
			<motion.div
				initial={{ opacity: 0, scale: 0.9 }}
				whileInView={{ opacity: 1, scale: 1 }}
				className="md:col-span-1 md:row-span-1 bg-[#1A1A1A] text-white p-8 flex flex-col justify-center rounded-3xl"
			>
				<h3 className="text-xl font-bold font-heading mb-4 uppercase tracking-tighter">
					Tech Stack
				</h3>
				<div className="flex flex-wrap gap-2">
					{skills.map((tech) => (
						<span
							key={tech.name}
							className="px-2 py-1 border border-white/20 text-[10px] font-bold uppercase tracking-wider"
						>
							{tech.name}
						</span>
					))}
				</div>
			</motion.div>

			{/* Experience Bento Tile */}
			<motion.div
				initial={{ opacity: 0, scale: 0.9 }}
				whileInView={{ opacity: 1, scale: 1 }}
				className="md:col-span-2 md:row-span-1 border-2 border-[#1A1A1A] p-8 flex flex-col justify-between rounded-3xl"
			>
				<div className="flex justify-between items-start">
					<h3 className="text-4xl font-bold font-heading tracking-tighter">
						4+ YEARS
					</h3>
					<div className="w-12 h-12 bg-[#FF4500] rounded-full flex items-center justify-center">
						<svg
							width="24"
							height="24"
							viewBox="0 0 24 24"
							fill="none"
							stroke="white"
							strokeWidth="2"
							strokeLinecap="round"
							strokeLinejoin="round"
						>
							<path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
						</svg>
					</div>
				</div>
				<p className="text-lg font-medium opacity-80">
					Scaling products from zero to millions of users with robust
					engineering and cutting-edge AI.
				</p>
			</motion.div>
		</div>
	);
};

export default BentoGrid;
