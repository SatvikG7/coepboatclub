/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, AlertCircle, Send } from "lucide-react";
import {
    FORGE_EASE,
    ForgeHeading,
    ForgeReveal,
    Magnet,
    SpotlightCard,
} from "@/components/forge-motion";

export default function ContactUs() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });
    const [status, setStatus] = useState<
        "idle" | "submitting" | "success" | "error"
    >("idle");

    const handleChange = (e: { target: { id: any; value: any } }) => {
        const { id, value } = e.target;
        setFormData({ ...formData, [id]: value });
    };

    const handleSubmit = async (e: { preventDefault: () => void }) => {
        e.preventDefault();
        setStatus("submitting");
        const scriptURL =
            "https://script.google.com/macros/s/AKfycbzkMG-ZvNf5ujJFxPmIzQ3sWdHPniYf71HEdWY-Bq3OspdT9VmQbYRHpvs1AohyoFLNKg/exec";

        try {
            const response = await fetch(scriptURL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
                mode: "no-cors",
            });
            console.log("Success:", response);
            setStatus("success");
            setFormData({ name: "", email: "", subject: "", message: "" });
        } catch (error) {
            console.error("Error:", error);
            setStatus("error");
        }
    };

    return (
        <section className="min-h-screen py-14 px-4">
            <ForgeReveal className="max-w-screen-md mx-auto">
                <SpotlightCard className="p-6 md:p-10">
                    <ForgeHeading
                        title="Contact Us"
                        subtitle="Reach Out to the Boat Club"
                        className="mb-4"
                    />
                    <p className="mb-8 font-light text-center text-slate-600 dark:text-slate-300 sm:text-lg">
                        Got a technical issue? Want to send feedback? Need
                        details about us? Let us know.
                    </p>

                    <AnimatePresence mode="wait">
                        {status === "success" && (
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.3, ease: FORGE_EASE }}
                                className="mb-6 flex items-center gap-3 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300"
                            >
                                <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
                                <span>Message sent successfully!</span>
                            </motion.div>
                        )}
                        {status === "error" && (
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.3, ease: FORGE_EASE }}
                                className="mb-6 flex items-center gap-3 p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-700 dark:text-rose-300"
                            >
                                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                                <span>
                                    An error occurred while sending your
                                    message. Please try again.
                                </span>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label
                                htmlFor="name"
                                className="block mb-2 text-sm font-semibold text-slate-800 dark:text-slate-200"
                            >
                                Your Name
                            </label>
                            <input
                                type="text"
                                id="name"
                                value={formData.name}
                                onChange={handleChange}
                                className="shadow-sm bg-white/80 dark:bg-slate-900/80 border border-amber-900/20 dark:border-amber-500/25 text-slate-900 dark:text-white text-sm rounded-xl focus:ring-2 focus:ring-amber-400 focus:border-amber-400 outline-none block w-full p-3 transition"
                                placeholder="Name"
                                required
                            />
                        </div>
                        <div>
                            <label
                                htmlFor="email"
                                className="block mb-2 text-sm font-semibold text-slate-800 dark:text-slate-200"
                            >
                                Your email
                            </label>
                            <input
                                type="email"
                                id="email"
                                value={formData.email}
                                onChange={handleChange}
                                className="shadow-sm bg-white/80 dark:bg-slate-900/80 border border-amber-900/20 dark:border-amber-500/25 text-slate-900 dark:text-white text-sm rounded-xl focus:ring-2 focus:ring-amber-400 focus:border-amber-400 outline-none block w-full p-3 transition"
                                placeholder="name@example.com"
                                required
                            />
                        </div>
                        <div>
                            <label
                                htmlFor="subject"
                                className="block mb-2 text-sm font-semibold text-slate-800 dark:text-slate-200"
                            >
                                Subject
                            </label>
                            <input
                                type="text"
                                id="subject"
                                value={formData.subject}
                                onChange={handleChange}
                                className="block w-full p-3 text-sm text-slate-900 dark:text-white border border-amber-900/20 dark:border-amber-500/25 rounded-xl shadow-sm bg-white/80 dark:bg-slate-900/80 focus:ring-2 focus:ring-amber-400 focus:border-amber-400 outline-none transition"
                                placeholder="Let us know how we can help you"
                                required
                            />
                        </div>
                        <div>
                            <label
                                htmlFor="message"
                                className="block mb-2 text-sm font-semibold text-slate-800 dark:text-slate-200"
                            >
                                Your message
                            </label>
                            <textarea
                                id="message"
                                rows={6}
                                value={formData.message}
                                onChange={handleChange}
                                className="block p-3 w-full text-sm text-slate-900 dark:text-white bg-white/80 dark:bg-slate-900/80 rounded-xl shadow-sm border border-amber-900/20 dark:border-amber-500/25 focus:ring-2 focus:ring-amber-400 focus:border-amber-400 outline-none transition"
                                placeholder="Leave a comment..."
                            ></textarea>
                        </div>
                        <Magnet>
                            <button
                                type="submit"
                                disabled={status === "submitting"}
                                className="inline-flex items-center gap-2 px-7 py-3 text-sm font-semibold text-slate-950 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full shadow-lg shadow-amber-500/20 hover:brightness-110 transition disabled:opacity-60"
                            >
                                <Send className="w-4 h-4" />
                                <span>
                                    {status === "submitting"
                                        ? "Sending..."
                                        : "Send message"}
                                </span>
                            </button>
                        </Magnet>
                    </form>
                </SpotlightCard>
            </ForgeReveal>
        </section>
    );
}
