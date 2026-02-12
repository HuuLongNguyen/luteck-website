'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { Button } from '@/components/ui/Button';

type ContactFormData = {
    name: string;
    email: string;
    company: string;
    service: string;
    message: string;
};

export function Contact() {
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ContactFormData>();
    const [submitted, setSubmitted] = useState(false);

    const onSubmit = async (data: ContactFormData) => {
        // Simulate API call or integrate with Resend
        console.log(data);
        await new Promise(resolve => setTimeout(resolve, 1000));
        setSubmitted(true);
    };

    if (submitted) {
        return (
            <section id="contact" className="section-padding bg-slate-900 text-white min-h-[500px] flex items-center justify-center">
                <div className="text-center max-w-lg mx-auto">
                    <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Send className="h-8 w-8 text-white" />
                    </div>
                    <h2 className="text-3xl font-bold mb-4">Thank You!</h2>
                    <p className="text-slate-300 mb-8">
                        Your message has been received. Our team will get back to you shortly to discuss your project.
                    </p>
                    <Button variant="outline" className="text-white border-white hover:bg-white hover:text-slate-900" onClick={() => setSubmitted(false)}>
                        Send Another Message
                    </Button>
                </div>
            </section>
        );
    }

    return (
        <section id="contact" className="section-padding bg-slate-900 text-white relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-800/30 transform skew-x-12" />

            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 relative z-10">
                <div>
                    <span className="text-emerald-600 font-semibold uppercase tracking-wider text-sm mb-2 block">
                        Get in Touch
                    </span>
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">
                        Let's Build Something <span className="text-emerald-600">Extraordinary</span>
                    </h2>
                    <p className="text-slate-300 text-lg mb-12 leading-relaxed">
                        Ready to transform your business with Microsoft cloud solutions?
                        Contact us for a free consultation and architectural review.
                    </p>

                    <div className="space-y-8">
                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 rounded-lg bg-slate-800 flex items-center justify-center flex-shrink-0">
                                <Mail className="h-6 w-6 text-emerald-600" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-lg mb-1">Email Us</h3>
                                <p className="text-slate-400">contact@luteck.com</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 rounded-lg bg-slate-800 flex items-center justify-center flex-shrink-0">
                                <Phone className="h-6 w-6 text-emerald-600" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-lg mb-1">Call Us</h3>
                                <p className="text-slate-400">+1 (555) 123-4567</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 rounded-lg bg-slate-800 flex items-center justify-center flex-shrink-0">
                                <MapPin className="h-6 w-6 text-emerald-600" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-lg mb-1">Office</h3>
                                <p className="text-slate-400">Silicon Valley, CA</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-2xl p-8 md:p-10 shadow-2xl text-slate-900">
                    <h3 className="text-2xl font-bold mb-6">Send us a message</h3>

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700">Full Name</label>
                                <input
                                    {...register("name", { required: "Name is required" })}
                                    className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-600/50 focus:border-emerald-600 transition-all bg-slate-50"
                                    placeholder="John Doe"
                                />
                                {errors.name && <p className="text-red-500 text-xs">{errors.name.message}</p>}
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700">Work Email</label>
                                <input
                                    {...register("email", {
                                        required: "Email is required",
                                        pattern: { value: /^\S+@\S+$/i, message: "Invalid email address" }
                                    })}
                                    className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-600/50 focus:border-emerald-600 transition-all bg-slate-50"
                                    placeholder="john@company.com"
                                />
                                {errors.email && <p className="text-red-500 text-xs">{errors.email.message}</p>}
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700">Company</label>
                            <input
                                {...register("company")}
                                className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-600/50 focus:border-emerald-600 transition-all bg-slate-50"
                                placeholder="Your Company Ltd"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700">Service of Interest</label>
                            <select
                                {...register("service", { required: "Please select a service" })}
                                className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-600/50 focus:border-emerald-600 transition-all bg-slate-50"
                            >
                                <option value="">Select a service...</option>
                                <option value="enterprise-software">Enterprise Software</option>
                                <option value="cloud-migration">Cloud Migration</option>
                                <option value="consulting">Technical Consulting</option>
                                <option value="other">Other</option>
                            </select>
                            {errors.service && <p className="text-red-500 text-xs">{errors.service.message}</p>}
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700">Message</label>
                            <textarea
                                {...register("message", { required: "Message is required" })}
                                rows={4}
                                className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-600/50 focus:border-emerald-600 transition-all bg-slate-50 resize-none"
                                placeholder="Tell us about your project needs..."
                            />
                            {errors.message && <p className="text-red-500 text-xs">{errors.message.message}</p>}
                        </div>

                        <Button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full py-6 text-lg font-semibold shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all"
                        >
                            {isSubmitting ? 'Sending...' : 'Send Message'}
                        </Button>
                    </form>
                </div>
            </div>
        </section>
    );
}
