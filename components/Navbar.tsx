import { Coffee, Menu } from "lucide-react";

interface NavbarProps {
    onOrderClick?: () => void;
}

export default function Navbar({ onOrderClick }: NavbarProps) {
    return (
        <nav className="fixed top-0 left-0 w-full z-50 py-6 px-6 md:px-12 flex items-center justify-between border-b justify-between bg-gradient-to-b from-black/80 to-transparent backdrop-blur-sm border-white/5 transition-all duration-300">
            <div className="flex items-center gap-3">
                <Coffee className="w-6 h-6 text-white" />
                <span className="text-white font-bold text-xl tracking-widest uppercase">
                    Perfect Pour
                </span>
            </div>

            <div className="hidden md:flex items-center gap-8">
                <a href="#experience" className="text-sm font-medium tracking-wide text-white/70 hover:text-white transition-colors">
                    Experience
                </a>
                <a href="#about" className="text-sm font-medium tracking-wide text-white/70 hover:text-white transition-colors">
                    About
                </a>
                <a href="#menu" className="text-sm font-medium tracking-wide text-white/70 hover:text-white transition-colors">
                    Menu
                </a>
            </div>

            <div className="flex items-center gap-4">
                <button
                    onClick={onOrderClick}
                    className="hidden md:block px-6 py-2.5 bg-white text-black text-sm font-semibold tracking-wide rounded-full hover:bg-white/90 transition-colors shadow-[0_0_15px_rgba(255,255,255,0.2)]"
                >
                    Order Now
                </button>
                <button className="md:hidden text-white/80 hover:text-white">
                    <Menu className="w-6 h-6" />
                </button>
            </div>
        </nav>
    );
}
