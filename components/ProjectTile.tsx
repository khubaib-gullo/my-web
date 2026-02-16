import React from "react";
import { motion } from "framer-motion";
import { Project } from "../types";
import { ArrowUpRight } from "lucide-react";

interface ProjectTileProps {
	project: Project;
	index: number;
	onClick: () => void;
}

const ProjectTile: React.FC<ProjectTileProps> = ({
	project,
	index,
	onClick,
}) => {
	const isDark = project.color === "#1A1A1A";
	const isOrange = project.color === "#FF4500";

	return (
		<motion.div
			layoutId={`card-${project.id}`}
			initial={{ opacity: 0, y: 20 }}
			whileInView={{ opacity: 1, y: 0 }}
			transition={{ delay: index * 0.1 }}
			whileHover={{ y: -5 }}
			onClick={onClick}
			className={`
        ${project.gridSpan} cursor-pointer group relative overflow-hidden rounded-3xl p-8 flex flex-col justify-between
        ${isDark ? "bg-[#1A1A1A] text-white" : isOrange ? "bg-[#FF4500] text-white" : "bg-white border-2 border-[#1A1A1A] text-[#1A1A1A]"}
      `}
		>
			<div className="flex justify-between items-start z-10">
				<div>
					<span
						className={`text-[10px] font-bold uppercase tracking-[0.2em] opacity-60`}
					>
						{project.category}
					</span>
					<h3 className="text-3xl font-bold font-heading tracking-tighter mt-1">
						{project.title}
					</h3>
				</div>
				<motion.div
					whileHover={{ rotate: 45 }}
					className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors
            ${isDark ? "bg-white/10 group-hover:bg-[#FF4500]" : isOrange ? "bg-white/20 group-hover:bg-black" : "bg-black/5 group-hover:bg-[#FF4500]"}
          `}
				>
					<ArrowUpRight
						size={20}
						className={
							isDark || isOrange
								? "text-white"
								: "text-black group-hover:text-white"
						}
					/>
				</motion.div>
			</div>

			<div className="z-10">
				<div className="flex flex-wrap gap-2 mb-4">
					{project.tags.slice(0, 3).map((tag) => (
						<span
							key={tag}
							className={`px-2 py-1 text-[9px] font-bold uppercase tracking-widest rounded
              ${isDark ? "bg-white/10 text-white/80" : isOrange ? "bg-white/20 text-white" : "bg-black/5 text-black/60"}
            `}
						>
							{tag}
						</span>
					))}
				</div>
				<p className="text-sm opacity-70 line-clamp-2 max-w-xs">
					{project.description}
				</p>
			</div>

			{/* Decorative CSS patterns to give it an AI vibe */}
			<div className="absolute top-0 right-0 w-full h-full pointer-events-none opacity-[0.03] overflow-hidden">
				<div className="grid grid-cols-10 h-full w-full">
					{[...Array(100)].map((_, i) => (
						<div
							key={i}
							className={`border border-${isDark || isOrange ? "white" : "black"}`}
						></div>
					))}
				</div>
			</div>
		</motion.div>
	);
};

export default ProjectTile;
