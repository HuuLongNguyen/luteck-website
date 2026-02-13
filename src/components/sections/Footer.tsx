import Link from 'next/link';
import { Github, Linkedin, Twitter } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';

export function Footer() {
    return (
        <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    <div className="md:col-span-1">
                        <div className="flex items-center gap-2 mb-4">
                            <Logo className="h-8 w-8" />
                            <span className="text-2xl font-bold text-white tracking-tight">Luteck</span>
                        </div>
                        <p className="text-sm leading-relaxed mb-4">
                            Empowering businesses with high-performance Microsoft solutions and strategic consulting.
                        </p>
                        <div className="flex space-x-4">
                            <Link href="#" className="hover:text-white transition-colors">
                                <Linkedin className="h-5 w-5" />
                            </Link>
                            <Link href="#" className="hover:text-white transition-colors">
                                <Github className="h-5 w-5" />
                            </Link>
                            <Link href="#" className="hover:text-white transition-colors">
                                <Twitter className="h-5 w-5" />
                            </Link>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-4">Services</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="#" className="hover:text-emerald-600 transition-colors">Enterprise Software</Link></li>
                            <li><Link href="#" className="hover:text-emerald-600 transition-colors">Cloud Migration</Link></li>
                            <li><Link href="#" className="hover:text-emerald-600 transition-colors">Consulting</Link></li>
                            <li><Link href="#" className="hover:text-emerald-600 transition-colors">DevOps</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-4">Company</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="#" className="hover:text-emerald-600 transition-colors">About Us</Link></li>
                            <li><Link href="#" className="hover:text-emerald-600 transition-colors">Our Work</Link></li>
                            <li><Link href="#" className="hover:text-emerald-600 transition-colors">Careers</Link></li>
                            <li><Link href="#" className="hover:text-emerald-600 transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-4">Legal</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="#" className="hover:text-emerald-600 transition-colors">Privacy Policy</Link></li>
                            <li><Link href="#" className="hover:text-emerald-600 transition-colors">Terms of Service</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
                    <p>&copy; {new Date().getFullYear()} Luteck Software Consulting. All rights reserved.</p>
                    <p className="mt-2 md:mt-0">Innovative Solutions for the Microsoft Cloud</p>
                </div>
            </div>
        </footer>
    );
}
