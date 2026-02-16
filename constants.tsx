import React from "react";
import { Project, SocialLink } from "./types";
import {
	Github,
	Linkedin,
	Twitter,
	Mail,
	ExternalLink,
	Cpu,
	Globe,
	Database,
} from "lucide-react";

export const COLORS = {
	cream: "#F8F7F2",
	obsidian: "#1A1A1A",
	orange: "#FF4500",
};

const projects = [
	{
		title: "Digital Nexus",
		description:
			"A software agency website emphasizing impressive visuals and advanced scroll effects (like parallax and cinematic transitions )",
		technologies: [
			"Next.js",
			"TypeScript",
			"Node.js",
			"MongoDB",
			"Tailwind CSS",
		],
		link: "https://digital-nexus-two.vercel.app/",
		imageUrl: "images/Screenshot (202).png",
	},
	{
		title: "Eflyer.",
		description: "E-commerce website ",
		technologies: [
			"React",
			"Typescript",
			"Tailwind",
			"Nodejs",
			"Express",
			"MongoDB",
		],
		link: "https://eflyer-jade.vercel.app/",
		imageUrl: "images/Screenshot (201).png",
	},

	{
		title: "Alex Morgan",
		description: "A personal portfolio website of a Developer & UI Designer",
		technologies: ["React", "TypeScript", "Tailwind CSS", "Vite", "JS"],
		link: "https://alex-portfolio-five-neon.vercel.app/",
		imageUrl: "images/Screenshot (203).png",
	},
	{
		title: "STRIDE.STYLE",
		description:
			"Shoes website, designed with a custom theme.Appeal and minimal loading time.",
		technologies: ["React", "TypeScript", "Tailwind CSS", "Vite", "JS"],
		link: "https://stride-style-three.vercel.app/",
		imageUrl: "images/Screenshot (206).png",
	},
];

export const PROJECTS: Project[] = [
	{
		id: "1",
		title: "NeuralVision AI",
		category: "Computer Vision",
		description:
			"A real-time edge computing solution for object detection and semantic segmentation with 98% accuracy.",
		tags: ["Python", "PyTorch", "React", "AWS"],
		color: "#1A1A1A",
		gridSpan: "md:col-span-2 md:row-span-2",
	},
	{
		id: "2",
		title: "FinFlow SaaS",
		category: "Full Stack",
		description:
			"Enterprise resource planning dashboard for high-frequency trading firms with real-time analytics.",
		tags: ["Next.js", "Go", "PostgreSQL", "Redis"],
		color: "#FF4500",
		gridSpan: "md:col-span-1 md:row-span-1",
	},
	{
		id: "3",
		title: "LLM Whisperer",
		category: "Natural Language Processing",
		description:
			"An advanced prompt engineering workbench for testing and deploying RAG pipelines at scale.",
		tags: ["LangChain", "OpenAI", "TypeScript", "VectorDB"],
		color: "#1A1A1A",
		gridSpan: "md:col-span-1 md:row-span-2",
	},
	{
		id: "4",
		title: "CryptoSentinel",
		category: "Web3 / Security",
		description:
			"Smart contract vulnerability scanner powered by custom ML models trained on 10M+ audits.",
		tags: ["Solidity", "Python", "Ether.js"],
		color: "#F8F7F2",
		gridSpan: "md:col-span-1 md:row-span-1",
	},
	{
		id: "5",
		title: "CloudSync Pro",
		category: "DevOps / Infrastructure",
		description:
			"Serverless deployment engine designed for multi-cloud orchestration and zero-downtime migrations.",
		tags: ["Docker", "Terraform", "Kubernetes"],
		color: "#1A1A1A",
		gridSpan: "md:col-span-2 md:row-span-1",
	},
];

export const SOCIALS: SocialLink[] = [
	{ name: "GitHub", url: "https://github.com/khubaib-gullo/", icon: "github" },
	{
		name: "LinkedIn",
		url: "www.linkedin.com/in/khubaibgullo",
		icon: "linkedin",
	},
	{ name: "X", url: "https://twitter.com", icon: "twitter" },
];
