'use client';

import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle, Layers, Server, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const valueProps = [
    {
        title: 'Microsoft Expertise',
        description: 'Deep specialization in .NET, Azure, and Microsoft Cloud ecosystems.',
        icon: Server,
    },
    {
        title: 'Scalable Architecture',
        description: 'Future-proof solutions built to grow with your business demands.',
        icon: Layers,
    },
    {
        title: 'Business-Driven Results',
        description: 'Strategic consulting that turns technology into tangible ROI.',
        icon: TrendingUp,
    },
];

export function Hero() {
    return (
        <section className="relative pt-24 pb-32 sm:pt-32 sm:pb-40 overflow-hidden bg-slate-50">
            {/* Background Elements */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-emerald-600/10 rounded-full blur-3xl opacity-60" />
                <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-brand-slate/10 rounded-full blur-3xl opacity-60" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="inline-block py-1 px-3 rounded-full bg-emerald-600/10 text-emerald-600 font-semibold text-sm mb-6 border border-emerald-600/20">
                        Premium Software Development & Consulting
                    </span>
                    <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-slate-900 mb-6">
                        Empowering Businesses with <br className="hidden md:block" />
                        <span className="text-emerald-600">High-Performance</span> Microsoft Solutions
                    </h1>
                    <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-600 mb-10 leading-relaxed">
                        Expert software development and strategic consulting specializing in .NET, Azure, and Microsoft Cloud ecosystems. We turn your complex challenges into scalable digital assets.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center mb-20">
                        <Button size="lg" className="rounded-full px-8 text-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all">
                            Start Your Project Today <ArrowRight className="ml-2 h-5 w-5" />
                        </Button>
                        <Button variant="outline" size="lg" className="rounded-full px-8 text-lg border-slate-300 text-slate-700 hover:border-emerald-600 hover:text-emerald-600">
                            View Our Work
                        </Button>
                    </div>
                </motion.div>

                {/* Value Proposition Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
                    {valueProps.map((prop, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                            className="glass-card p-8 rounded-2xl hover:border-emerald-600/30 group"
                        >
                            <div className="h-12 w-12 rounded-lg bg-emerald-600/10 flex items-center justify-center mb-6 group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-300">
                                <prop.icon className="h-6 w-6 text-emerald-600 group-hover:text-white transition-colors duration-300" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">{prop.title}</h3>
                            <p className="text-slate-600 leading-relaxed">{prop.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
