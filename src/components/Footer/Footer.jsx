
const Footer = () => {
    return (
        <footer className="bg-slate-900 px-4 py-12 text-slate-300 sm:px-6">
            <div className="mx-auto max-w-6xl">

                {/* Main Footer */}
                <div className="grid grid-cols-2 gap-8 sm:grid-cols-2 lg:grid-cols-5">

                    {/* Brand */}
                    <div className="col-span-2 lg:col-span-1">
                        <h2 className="text-2xl font-bold text-white">
                            DigiTools
                        </h2>

                        <p className="mt-4 text-sm leading-relaxed text-slate-400">
                            Premium digital tools for creators,
                            professionals, and businesses. Work smarter
                            with our suite of powerful tools.
                        </p>
                    </div>

                    {/* Product */}
                    <div>
                        <h3 className="mb-4 font-semibold text-white">
                            Product
                        </h3>

                        <ul className="space-y-3 text-sm text-slate-400">
                            <li><a href="#" className="hover:text-white">Features</a></li>
                            <li><a href="#" className="hover:text-white">Pricing</a></li>
                            <li><a href="#" className="hover:text-white">Templates</a></li>
                            <li><a href="#" className="hover:text-white">Integrations</a></li>
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h3 className="mb-4 font-semibold text-white">
                            Company
                        </h3>

                        <ul className="space-y-3 text-sm text-slate-400">
                            <li><a href="#" className="hover:text-white">About</a></li>
                            <li><a href="#" className="hover:text-white">Blog</a></li>
                            <li><a href="#" className="hover:text-white">Careers</a></li>
                            <li><a href="#" className="hover:text-white">Press</a></li>
                        </ul>
                    </div>

                    {/* Resources */}
                    <div>
                        <h3 className="mb-4 font-semibold text-white">
                            Resources
                        </h3>

                        <ul className="space-y-3 text-sm text-slate-400">
                            <li><a href="#" className="hover:text-white">Documentation</a></li>
                            <li><a href="#" className="hover:text-white">Help Center</a></li>
                            <li><a href="#" className="hover:text-white">Community</a></li>
                            <li><a href="#" className="hover:text-white">Contact</a></li>
                        </ul>
                    </div>

                    {/* Social Links */}
                    <div>
                        <h3 className="mb-4 font-semibold text-white">
                            Social Links
                        </h3>

                        <div className="flex gap-3">
                            <a href="#" aria-label="YouTube"
                                className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-sm font-bold text-slate-900 hover:bg-purple-300">
                                ▶
                            </a>

                            <a href="#" aria-label="Facebook"
                                className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-sm font-bold text-slate-900 hover:bg-purple-300">
                                f
                            </a>

                            <a href="#" aria-label="X"
                                className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-sm font-bold text-slate-900 hover:bg-purple-300">
                                X
                            </a>
                        </div>
                    </div>

                </div>

                {/* Bottom Footer */}
                <div className="mt-12 flex flex-col gap-4 border-t border-slate-700 pt-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">

                    <p>
                        © 2026 DigiTools. All rights reserved.
                    </p>

                    <div className="flex flex-wrap gap-5">
                        <a href="#" className="hover:text-white">Privacy Policy</a>
                        <a href="#" className="hover:text-white">Terms of Service</a>
                        <a href="#" className="hover:text-white">Cookies</a>
                    </div>

                </div>

            </div>
        </footer>
    )
}

export default Footer
