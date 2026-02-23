"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Plus, ShoppingBag, CheckCircle2 } from "lucide-react";

interface OrderModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function OrderModal({ isOpen, onClose }: OrderModalProps) {
    const [isConfirmed, setIsConfirmed] = useState(false);

    // Simple cart state
    const [cart, setCart] = useState([
        { id: 1, name: "Classic Cappuccino", price: 280, quantity: 1, image: "☕" },
        { id: 2, name: "Cold Brew", price: 360, quantity: 0, image: "🧊" },
        { id: 3, name: "Caffè Latte", price: 290, quantity: 0, image: "🥛" },
    ]);

    const updateQuantity = (id: number, delta: number) => {
        setCart((prev) =>
            prev.map((item) =>
                item.id === id ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item
            )
        );
    };

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const handleConfirm = () => {
        if (total === 0) return;
        setIsConfirmed(true);
        setTimeout(() => {
            setIsConfirmed(false);
            // Reset cart
            setCart(cart.map(c => ({ ...c, quantity: c.id === 1 ? 1 : 0 })));
            onClose();
        }, 2500);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 z-50 bg-[#050505]/80 backdrop-blur-md"
                    />

                    {/* Modal Container */}
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0, y: 30 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.95, opacity: 0, y: 30 }}
                            transition={{ type: "spring", stiffness: 350, damping: 25 }}
                            className="pointer-events-auto relative w-full max-w-md bg-[#11051F]/90 backdrop-blur-2xl border border-purple-500/30 p-8 rounded-3xl shadow-[0_0_50px_rgba(168,85,247,0.15)] overflow-hidden"
                        >
                            {/* Internal Glow Details */}
                            <div className="absolute inset-0 bg-gradient-to-tr from-purple-600/10 via-transparent to-purple-400/5 pointer-events-none" />
                            <div className="absolute inset-0 rounded-3xl border border-purple-400/40 shadow-[0_0_20px_rgba(192,132,252,0.3)_inset] pointer-events-none" />

                            {/* Close Button */}
                            <button
                                onClick={onClose}
                                className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors z-20"
                            >
                                <X className="w-6 h-6" />
                            </button>

                            {isConfirmed ? (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="flex flex-col items-center justify-center py-12 text-center"
                                >
                                    <CheckCircle2 className="w-16 h-16 text-purple-400 mb-6 drop-shadow-[0_0_15px_rgba(192,132,252,0.5)]" />
                                    <h3 className="text-2xl font-bold text-white tracking-wide mb-2">Order Confirmed</h3>
                                    <p className="text-purple-200/70 font-light tracking-wide text-sm">Your coffee is being prepared.</p>
                                </motion.div>
                            ) : (
                                <div className="relative z-10 flex flex-col h-full w-full">
                                    <div>
                                        <h2 className="text-2xl font-bold tracking-widest uppercase text-white mb-1">
                                            Your Order
                                        </h2>
                                        <p className="text-sm text-purple-200/60 font-light tracking-wide mb-8">
                                            Review your luxury selections.
                                        </p>
                                    </div>

                                    {/* Cart Items List */}
                                    <div className="flex flex-col gap-4 mb-8">
                                        {cart.map((item) => (
                                            <div key={item.id} className="flex items-center justify-between p-3 rounded-2xl bg-white/5 border border-white/10 hover:border-purple-500/30 transition-colors">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-12 h-12 rounded-full bg-black/50 border border-white/5 flex items-center justify-center text-2xl shadow-[0_0_10px_rgba(168,85,247,0.1)_inset]">
                                                        {item.image}
                                                    </div>
                                                    <div className="flex flex-col">
                                                        <span className="text-white font-medium text-sm tracking-wide">{item.name}</span>
                                                        <span className="text-purple-300/80 text-xs tracking-wider">₹{item.price}</span>
                                                    </div>
                                                </div>

                                                {/* Quantity Stepper */}
                                                <div className="flex items-center gap-3 bg-black/40 rounded-full px-2 py-1 border border-white/10">
                                                    <button
                                                        onClick={() => updateQuantity(item.id, -1)}
                                                        className="text-white/60 hover:text-white transition-colors p-1"
                                                    >
                                                        <Minus size={14} />
                                                    </button>
                                                    <span className="text-white font-medium text-sm w-4 text-center">
                                                        {item.quantity}
                                                    </span>
                                                    <button
                                                        onClick={() => updateQuantity(item.id, 1)}
                                                        className="text-white/60 hover:text-white transition-colors p-1"
                                                    >
                                                        <Plus size={14} />
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="mt-auto border-t border-white/10 pt-6">
                                        <div className="flex justify-between items-end mb-6">
                                            <span className="text-purple-200/70 uppercase tracking-widest text-xs font-semibold">Total</span>
                                            <span className="text-white text-3xl font-bold tracking-tight">₹{total}</span>
                                        </div>

                                        <button
                                            onClick={handleConfirm}
                                            disabled={total === 0}
                                            className={`w-full py-4 rounded-full font-bold tracking-widest uppercase text-sm transition-all flex items-center justify-center gap-3
                        ${total > 0
                                                    ? "bg-purple-600 text-white shadow-[0_0_20px_rgba(168,85,247,0.5)] hover:shadow-[0_0_30px_rgba(168,85,247,0.8)] hover:bg-purple-500 transform hover:-translate-y-0.5 border border-purple-400"
                                                    : "bg-white/5 text-white/30 border border-white/10 cursor-not-allowed"
                                                }`}
                                        >
                                            <ShoppingBag size={18} />
                                            Confirm & Pay
                                        </button>
                                    </div>

                                </div>
                            )}
                        </motion.div>
                    </div>
                </>
            )}
        </AnimatePresence>
    );
}
