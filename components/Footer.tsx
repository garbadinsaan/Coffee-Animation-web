export default function Footer() {
    return (
        <footer className="w-full bg-black py-20 px-6 border-t border-white/10 text-white">
            <div className="container mx-auto max-w-6xl flex flex-col md:flex-row justify-between items-start md:items-center gap-10">
                <div className="flex flex-col gap-4 max-w-sm">
                    <h3 className="text-2xl font-bold tracking-widest uppercase">The Perfect Pour</h3>
                    <p className="text-white/50 text-sm font-light leading-relaxed">
                        Elevating the cappuccino experience through precision, artistry, and the finest ingredients globally sourced.
                    </p>
                </div>

                <div className="flex gap-16">
                    <div className="flex flex-col gap-3">
                        <h4 className="text-sm font-semibold uppercase tracking-wider mb-2">Explore</h4>
                        <a href="#" className="text-sm text-white/50 hover:text-white transition-colors">Our Beans</a>
                        <a href="#" className="text-sm text-white/50 hover:text-white transition-colors">Locations</a>
                        <a href="#" className="text-sm text-white/50 hover:text-white transition-colors">Masterclasses</a>
                    </div>
                    <div className="flex flex-col gap-3">
                        <h4 className="text-sm font-semibold uppercase tracking-wider mb-2">Social</h4>
                        <a href="#" className="text-sm text-white/50 hover:text-white transition-colors">Instagram</a>
                        <a href="#" className="text-sm text-white/50 hover:text-white transition-colors">Twitter</a>
                        <a href="#" className="text-sm text-white/50 hover:text-white transition-colors">Journal</a>
                    </div>
                </div>
            </div>
            <div className="container mx-auto max-w-6xl mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/30 tracking-wide">
                <p>&copy; {new Date().getFullYear()} The Perfect Pour. All rights reserved.</p>
                <div className="flex gap-6">
                    <a href="#" className="hover:text-white/80 transition-colors">Privacy Policy</a>
                    <a href="#" className="hover:text-white/80 transition-colors">Terms of Service</a>
                </div>
            </div>
        </footer>
    );
}
