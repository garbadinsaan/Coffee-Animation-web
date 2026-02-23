export default function Menu() {
    const menuItems = [
        { name: "Espresso Solo", price: "₹180" },
        { name: "Double Macchiato", price: "₹220" },
        { name: "Classic Cappuccino", price: "₹280" },
        { name: "Velvet Flat White", price: "₹310" },
        { name: "Caffè Latte", price: "₹290" },
        { name: "Dark Mocha", price: "₹340" },
        { name: "Cortado", price: "₹240" },
        { name: "Nitro Cold Brew", price: "₹360" },
        { name: "Affogato Al Caffè", price: "₹380" },
        { name: "Vanilla Bean Latte", price: "₹330" },
    ];

    return (
        <section id="menu" className="relative w-full bg-[#050505] py-32 px-6 flex flex-col items-center justify-center">

            <div className="w-full max-w-2xl mx-auto">

                {/* Floating Card */}
                <div
                    className="relative bg-[#301934] p-10 md:p-14 border border-[#c084fc]/30 overflow-hidden"
                    style={{
                        boxShadow: "0 0 40px rgba(168, 85, 247, 0.2), inset 0 0 30px rgba(168,85,247,0.1)",
                        backdropFilter: "blur(10px)"
                    }}
                >
                    {/* Subtle glowing purple rim light effect via absolute div */}
                    <div className="absolute inset-0 border border-purple-400/40 shadow-[0_0_20px_rgba(192,132,252,0.4)_inset] pointer-events-none" />

                    {/* Glowing Top Edge specifically */}
                    <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-purple-300 to-transparent shadow-[0_0_15px_rgba(216,180,254,1)]"></div>

                    <div className="relative z-10 flex flex-col items-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-semibold tracking-widest uppercase text-[#F5F5F5] mb-4">
                            The Collection
                        </h2>
                        <div className="w-16 h-[2px] bg-purple-400/60 shadow-[0_0_10px_rgba(192,132,252,0.8)]"></div>
                    </div>

                    <div className="relative z-10 flex flex-col gap-5">
                        {menuItems.map((item, idx) => (
                            <div key={idx} className="flex justify-between items-end border-b border-white/5 pb-2 group cursor-pointer hover:border-purple-400/30 transition-colors">
                                <span className="text-[#F5F5F5] text-lg lg:text-xl font-medium tracking-wide group-hover:text-white transition-colors">
                                    {item.name}
                                </span>
                                {/* Dotted line connector */}
                                <div className="flex-grow mx-4 md:mx-6 border-b border-dashed border-white/20 mb-[6px] opacity-30 group-hover:opacity-60 transition-opacity"></div>
                                <span className="text-[#E6E6FA] text-lg lg:text-xl font-light tracking-wider opacity-90 group-hover:opacity-100 group-hover:text-purple-200 transition-all">
                                    {item.price}
                                </span>
                            </div>
                        ))}
                    </div>

                </div>
            </div>
        </section>
    );
}
