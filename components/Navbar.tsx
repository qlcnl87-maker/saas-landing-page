"use client";

import Link from "next/link";

export default function Navbar() {
    return (
        <nav className="sticky top-0 z-50 w-full glass border-b-0">
            <div className="container mx-auto px-6 h-16 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center font-bold text-white">
                        W
                    </div>
                    <span className="text-xl font-bold tracking-tight">WriteFlow</span>
                </div>

                <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted">
                    <Link href="#features" className="hover:text-white transition-colors">Features</Link>
                    <Link href="#pricing" className="hover:text-white transition-colors">Pricing</Link>
                    <Link href="#faq" className="hover:text-white transition-colors">FAQ</Link>
                </div>

                <div className="flex items-center gap-4">
                    <button className="text-sm font-medium hover:text-white transition-colors text-muted">Login</button>
                    <button className="bg-primary hover:bg-primary/90 text-white px-5 py-2 rounded-full text-sm font-medium transition-all">
                        Sign Up
                    </button>
                </div>
            </div>
        </nav>
    );
}
