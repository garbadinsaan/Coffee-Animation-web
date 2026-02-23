"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle2, Clock } from "lucide-react";
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";

interface BookingModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function BookingModal({ isOpen, onClose }: BookingModalProps) {
    const [booking, setBooking] = useState({
        date: new Date() as Date | undefined,
        time: "14:00",
        coffee: "The Flight",
    });
    const [isConfirmed, setIsConfirmed] = useState(false);

    // Suggested Tasting Menu
    const tastingMenu = [
        { id: "The Flight", desc: "Espresso, Cortado, Nitro Brew" },
        { id: "Origin Masterclass", desc: "Single-origin deep dive" },
        { id: "Extraction Workshop", desc: "Hands-on brewing" },
    ];

    const timeSlots = ["10:00 AM", "12:00 PM", "2:00 PM", "4:00 PM", "6:00 PM"];

    const handleConfirm = () => {
        setIsConfirmed(true);
        setTimeout(() => {
            setIsConfirmed(false);
            onClose();
        }, 2500);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Blurred Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 z-50 bg-[#050505]/60 backdrop-blur-md"
                    />

                    {/* Modal Container */}
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.95, opacity: 0, y: 20 }}
                            transition={{ type: "spring", stiffness: 300, damping: 25 }}
                            className="pointer-events-auto relative w-full max-w-lg bg-[#1A0B2E]/80 backdrop-blur-xl border border-purple-500/20 p-8 rounded-3xl shadow-[0_0_40px_rgba(168,85,247,0.15)] overflow-hidden"
                        >
                            {/* Subtle Ambient Glow inside the card */}
                            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-transparent to-transparent pointer-events-none" />
                            {/* Purple Rim Edge */}
                            <div className="absolute inset-0 rounded-3xl border border-purple-400/30 shadow-[0_0_15px_rgba(192,132,252,0.2)_inset] pointer-events-none" />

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
                                    <h3 className="text-2xl font-semibold text-white tracking-wide mb-2">Booking Confirmed</h3>
                                    <p className="text-purple-200/70 font-light">We look forward to hosting your experience.</p>
                                </motion.div>
                            ) : (
                                <div className="relative z-10 flex flex-col gap-8">

                                    <div>
                                        <h2 className="text-2xl font-bold tracking-widest uppercase text-white mb-1">
                                            Reserve a Tasting
                                        </h2>
                                        <p className="text-sm text-purple-200/60 font-light tracking-wide">
                                            Select your preferred experience and time.
                                        </p>
                                    </div>

                                    {/* Coffee Selection */}
                                    <div className="flex flex-col gap-3">
                                        <label className="text-xs uppercase tracking-widest text-purple-300 font-semibold">Experience</label>
                                        <div className="grid grid-cols-1 gap-2">
                                            {tastingMenu.map((menu) => (
                                                <button
                                                    key={menu.id}
                                                    onClick={() => setBooking({ ...booking, coffee: menu.id })}
                                                    className={`flex flex-col items-start p-3 rounded-xl border transition-all ${booking.coffee === menu.id
                                                        ? "bg-purple-500/20 border-purple-400/50 shadow-[0_0_15px_rgba(168,85,247,0.2)]"
                                                        : "bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20"
                                                        }`}
                                                >
                                                    <span className="text-white font-medium text-sm tracking-wide">{menu.id}</span>
                                                    <span className="text-xs text-white/50 font-light">{menu.desc}</span>
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Date & Time Grid */}
                                    <div className="flex flex-col md:flex-row gap-6">
                                        {/* Dates */}
                                        <div className="flex flex-col gap-3">
                                            <div className="p-3 rounded-2xl bg-black/40 border border-purple-500/20 shadow-[0_0_15px_rgba(168,85,247,0.1)] backdrop-blur-md">
                                                <style>{`
                                                    .rdp {
                                                        --rdp-cell-size: 35px;
                                                        --rdp-accent-color: #a855f7;
                                                        --rdp-background-color: rgba(168,85,247,0.2);
                                                        margin: 0;
                                                    }
                                                    .rdp-day_selected, .rdp-day_selected:focus-visible, .rdp-day_selected:hover {
                                                        color: white;
                                                        font-weight: bold;
                                                        background-color: var(--rdp-accent-color);
                                                        box-shadow: 0 0 10px rgba(168, 85, 247, 0.6);
                                                    }
                                                    .rdp-button:hover:not([disabled]):not(.rdp-day_selected) {
                                                        background-color: var(--rdp-background-color);
                                                    }
                                                    .rdp-day {
                                                        color: rgba(255,255,255,0.7);
                                                    }
                                                    .rdp-head_cell {
                                                        color: rgba(216, 180, 254, 0.8);
                                                        font-size: 0.8rem;
                                                        font-weight: 600;
                                                        text-transform: uppercase;
                                                        letter-spacing: 0.05em;
                                                    }
                                                    .rdp-nav_button {
                                                        color: rgba(216, 180, 254, 0.8);
                                                    }
                                                    .rdp-nav_button:hover {
                                                        background-color: rgba(168,85,247,0.2);
                                                    }
                                                    .rdp-caption_label {
                                                        color: white;
                                                        font-size: 1rem;
                                                        font-weight: 600;
                                                        letter-spacing: 0.05em;
                                                    }
                                                `}</style>
                                                <DayPicker
                                                    mode="single"
                                                    selected={booking.date}
                                                    onSelect={(date) => setBooking({ ...booking, date })}
                                                    showOutsideDays
                                                    className="text-white"
                                                />
                                            </div>
                                        </div>

                                        {/* Times */}
                                        <div className="flex flex-col gap-3">
                                            <label className="flex items-center gap-2 text-xs uppercase tracking-widest text-purple-300 font-semibold">
                                                <Clock className="w-3 h-3" /> Time
                                            </label>
                                            <div className="flex flex-wrap gap-2">
                                                {timeSlots.map((time) => (
                                                    <button
                                                        key={time}
                                                        onClick={() => setBooking({ ...booking, time })}
                                                        className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${booking.time === time
                                                            ? "bg-purple-400/20 text-purple-200 border-purple-400 shadow-[0_0_10px_rgba(168,85,247,0.3)]"
                                                            : "bg-transparent border-white/20 text-white/60 hover:border-white/40 hover:text-white"
                                                            }`}
                                                    >
                                                        {time}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Confirm Button */}
                                    <button
                                        onClick={handleConfirm}
                                        className="w-full mt-2 py-4 rounded-xl bg-purple-600 text-white font-semibold tracking-wider uppercase text-sm border border-purple-500/50 shadow-[0_0_20px_rgba(147,51,234,0.4)] hover:bg-purple-500 hover:shadow-[0_0_25px_rgba(168,85,247,0.6)] transition-all transform hover:-translate-y-0.5"
                                    >
                                        Confirm Booking
                                    </button>

                                </div>
                            )}
                        </motion.div>
                    </div>
                </>
            )}
        </AnimatePresence>
    );
}
