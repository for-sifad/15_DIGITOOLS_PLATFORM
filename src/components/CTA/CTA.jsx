
const CTA = () => {
    return (
        <section className="bg-linear-to-r from-violet-600 via-purple-600 to-fuchsia-600 px-4 py-16 text-center sm:py-20">
            <div className="mx-auto max-w-3xl">

                <h2 className="text-2xl font-bold text-white sm:text-3xl">
                    Ready To Transform Your Workflow?
                </h2>

                <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/70">
                    Join thousands of professionals who are already using
                    DigiTools to work smarter.
                    <br />
                    Start your free trial today.
                </p>

                <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
                    <button className="rounded-full bg-white px-7 py-3 text-sm font-medium text-violet-700 transition hover:bg-slate-100">
                        Explore Products
                    </button>

                    <button className="rounded-full border border-white px-7 py-3 text-sm font-medium text-white transition hover:bg-white hover:text-violet-700">
                        View Pricing
                    </button>
                </div>

                <p className="mt-4 text-xs text-white/60">
                    14-day free trial · No credit card required · Cancel anytime
                </p>

            </div>
        </section>
    )
}

export default CTA
