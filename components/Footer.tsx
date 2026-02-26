export default function Footer() {
    return (
        <footer className="py-12 px-6 border-t border-white/5">
            <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-primary rounded flex items-center justify-center font-bold text-[10px] text-white">
                        W
                    </div>
                    <span className="text-sm font-bold tracking-tight">WriteFlow</span>
                </div>

                <div className="flex gap-8 text-xs text-muted">
                    <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                    <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                    <a href="#" className="hover:text-white transition-colors">Twitter</a>
                    <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
                </div>

                <div className="text-[10px] text-muted">
                    © 2024 WriteFlow AI Inc.
                </div>
            </div>
        </footer>
    );
}
