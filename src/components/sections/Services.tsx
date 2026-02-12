'use client';

import { motion } from 'framer-motion';
import { Cloud, Code2, LineChart, MoveRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const services = [
    {
        title: 'Custom Enterprise Software',
        description: 'We build scalable, mission-critical applications using modern .NET Core architecture and Microservices to drive efficiency.',
        icon: Code2,
        gradient: 'from-emerald-500 to-green-600',
    },
    {
        title: 'Cloud Migration & Strategy',
        description: 'Expert Azure cloud solutions, seamless migration strategies, and serverless computing to optimize infrastructure costs.',
        icon: Cloud,
        gradient: 'from-teal-400 to-emerald-500',
    },
    {
        title: 'Technical Consulting & Modernization',
        description: 'Revitalize legacy systems and streamline workflows with strategic technology roadmaps and architectural reviews.',
        icon: LineChart,
        gradient: 'from-green-500 to-cyan-600',
    },
];

export function Services() {
    return (
        <section id="services" className="section-padding bg-white relative overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-900">
                        Comprehensive <span className="text-emerald-600">Software Solutions</span>
                    </h2>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                        We deliver end-to-end development services tailored to your enterprise needs.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="group relative p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden"
                        >
                            {/* Hover Gradient Background */}
                            <div
                                className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
                            />

                            <div className={`inline-flex p-4 rounded-xl mb-6 bg-gradient-to-br ${service.gradient} shadow-lg`}>
                                <service.icon className="h-8 w-8 text-white" />
                            </div>

                            <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-emerald-600 transition-colors">
                                {service.title}
                            </h3>

                            <p className="text-slate-600 leading-relaxed mb-6">
                                {service.description}
                            </p>

                            <div className="flex items-center text-emerald-600 font-semibold group-hover:translate-x-1 transition-transform cursor-pointer">
                                <span>Learn more</span>
                                <MoveRight className="ml-2 h-4 w-4" />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
