'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Github, Monitor, Palette } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';
import Image from 'next/image';

const projects = [
    {
        title: 'Modern Cloud ERP Platform',
        description: 'A high-performance micro-ERP architecture built on the Power Platform, utilizing React and Vite for a seamless "Code First" modern web experience.',
        tags: ['React', 'TypeScript', 'Power Platform'],
        image: '/project-erp.png',
        link: 'https://github.com/HuuLongNguyen/mini-erp',
        github: 'https://github.com/HuuLongNguyen/mini-erp'
    },
    {
        title: 'Enterprise Teams Approval Hub',
        description: 'A fully bespoke Microsoft Teams application replicating core approval workflows with a custom Fluent UI frontend, enhancing corporate process efficiency.',
        tags: ['React', 'Teams SDK', 'Fluent UI'],
        image: '/project-fintech.png',
        link: 'https://github.com/HuuLongNguyen/approvals-teams-app',
        github: 'https://github.com/HuuLongNguyen/approvals-teams-app'
    },
    {
        title: 'Dynamics 365 Optimization Suite',
        description: 'Advanced client-side library for Dynamics 365 CRM, streamlining complex form behaviors and automating mission-critical business logic.',
        tags: ['JavaScript', 'Dynamics 365', 'CRM'],
        image: '/project-cloud.png',
        link: 'https://github.com/HuuLongNguyen/D365-CRM-Helper',
        github: 'https://github.com/HuuLongNguyen/D365-CRM-Helper'
    }
];

export function Portfolio() {
    return (
        <section id="portfolio" className="section-padding bg-slate-50 relative">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                    <div className="mb-6 md:mb-0">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-900">
                            Our <span className="text-emerald-600">Success Stories</span>
                        </h2>
                        <p className="text-lg text-slate-600 max-w-xl">
                            Showcasing our expertise in delivering high-impact digital solutions.
                        </p>
                    </div>
                    <Button variant="outline" className="hidden md:flex">
                        View All Projects
                    </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="bg-white rounded-2xl overflow-hidden shadow-lg border border-slate-100 hover:shadow-2xl transition-all duration-300 group"
                        >
                            <div className="h-56 relative overflow-hidden bg-slate-200">
                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 z-10">
                                    <Link href={project.link} className="p-3 bg-white rounded-full hover:bg-emerald-600 hover:text-white transition-colors transform translate-y-4 group-hover:translate-y-0 duration-300">
                                        <ExternalLink className="h-5 w-5" />
                                    </Link>
                                    <Link href={project.github} className="p-3 bg-white rounded-full hover:bg-slate-900 hover:text-white transition-colors transform translate-y-4 group-hover:translate-y-0 duration-300 delay-75">
                                        <Github className="h-5 w-5" />
                                    </Link>
                                </div>
                            </div>

                            <div className="p-6">
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {project.tags.map((tag) => (
                                        <span key={tag} className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-semibold rounded-full">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-emerald-600 transition-colors">
                                    {project.title}
                                </h3>
                                <p className="text-slate-600 text-sm leading-relaxed mb-4">
                                    {project.description}
                                </p>
                                <div className="pt-4 border-t border-slate-100">
                                    <span className="text-emerald-600 font-medium flex items-center cursor-pointer group-hover:translate-x-1 transition-transform text-sm">
                                        View Case Study <ArrowIcon className="ml-1 w-4 h-4" />
                                    </span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-12 text-center md:hidden">
                    <Button variant="outline">View All Projects</Button>
                </div>
            </div>
        </section>
    );
}

function ArrowIcon({ className }: { className?: string }) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
        >
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
        </svg>
    )
}
