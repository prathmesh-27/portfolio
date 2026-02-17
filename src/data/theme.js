export const theme = {
    gradients: {
        primary: "bg-gradient-to-r from-teal-400 to-emerald-500",
        primaryText: "bg-gradient-to-r from-teal-400 to-emerald-500 bg-clip-text text-transparent",
        cardGlow: "bg-gradient-to-r from-cyan-400/20 to-teal-400/20",
    },

    buttons: {
        primary:
            "rounded-xl font-semibold text-white bg-gradient-to-r from-teal-400 to-emerald-500 hover:opacity-90 transition active:scale-[0.98]",
        outline:
            "cursor-pointer rounded-xl border border-white/15 bg-white/5 text-sm font-semibold text-gray-200 shadow-sm backdrop-blur-md transition hover:bg-white/10",
    },

    text: {
        primary: " text-teal-300",
        muted: " text-gray-300",
        heading: " text-white font-bold",
    },

    inputFields: {
        primary: "rounded-xl border border-white/20 bg-transparent px-2 py-2 text-white placeholder:text-gray-500 outline-none transition focus:border-teal-400/60 focus:ring-2 focus:ring-teal-400/20"
    },

    glow: {
        primary: "pointer-events-none absolute -inset-6 rounded-2xl bg-gradient-to-r from-teal-500/20 to-emerald-500/20 blur-2xl opacity-70",
        hover: "hover:text-emerald-300",
        radial: " bg-gradient-to-r from-teal-500/25 to-emerald-500/25 blur-3xl"
    }
};
