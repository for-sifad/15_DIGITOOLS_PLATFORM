
import { HiOutlineCheck } from 'react-icons/hi2'

function Pricing() {
    return (
        <section className="w-full bg-white px-4 py-16 sm:px-6 sm:py-20">
            <div className="mx-auto w-full max-w-5xl">

                {/* Section Heading */}
                <div className="text-center">
                    <h2 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">
                        Simple, Transparent Pricing
                    </h2>

                    <p className="mt-2 text-xs text-gray-400 sm:text-sm">
                        Choose the perfect plan for your needs.
                    </p>
                </div>

                {/* Pricing Cards */}
                <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">

                    {/* Basic Plan */}
                    <div className="flex flex-col rounded-xl border border-gray-200 bg-[#F9FAFC] p-6 shadow-sm">
                        <h3 className="text-lg font-bold text-gray-900">Basic</h3>

                        <p className="mt-2 text-xs text-gray-400">
                            Perfect for getting started.
                        </p>

                        <div className="mt-5">
                            <span className="text-3xl font-extrabold text-gray-900">$9</span>
                            <span className="text-xs text-gray-400"> /month</span>
                        </div>

                        <ul className="mt-6 flex-1 space-y-4">
                            {[
                                'Access to basic tools',
                                'Limited monthly usage',
                                'Standard support',
                                'Regular updates',
                            ].map((feature) => (
                                <li key={feature} className="flex items-center gap-2 text-xs text-gray-600">
                                    <HiOutlineCheck className="shrink-0 text-emerald-500" />
                                    {feature}
                                </li>
                            ))}
                        </ul>

                        <button className="mt-8 w-full rounded-full border border-violet-600 py-3 text-sm font-bold bg-linear-to-r from-violet-600 to-purple-600 text-white transition-colors hover:bg-violet-50">
                            Get Started Free
                        </button>
                    </div>

                    {/* Pro Plan */}
                    <div className="relative flex flex-col rounded-xl border-2 border-violet-600 bg-linear-to-r from-violet-600 to-purple-600 text-white p-6 shadow-lg shadow-violet-100">

                        <span className="absolute right-5 top-5 rounded-full bg-amber-200 px-3 py-1 text-xs font-bold text-amber-700">
                            Popular
                        </span>

                        <h3 className="text-lg font-bold">Pro</h3>

                        <p className="mt-2 text-xs opacity-75">
                            Best for professionals.
                        </p>

                        <div className="mt-5">
                            <span className="text-3xl font-extrabold">$29</span>
                            <span className="text-xs"> /month</span>
                        </div>

                        <ul className="mt-6 flex-1 space-y-4">
                            {[
                                'Access to all premium tools',
                                'Unlimited monthly usage',
                                'Priority support',
                                'Exclusive templates',
                                'Early access to new tools',
                            ].map((feature) => (
                                <li key={feature} className="flex items-center gap-2 text-xs text-white">
                                    <HiOutlineCheck className="shrink-0 text-emerald-500" />
                                    {feature}
                                </li>
                            ))}
                        </ul>

                        <button className="mt-8 w-full rounded-full py-3 text-sm font-bold bg-white">
                            <h1 className="bg-linear-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
                                Start Pro Trial
                            </h1>
                        </button>
                    </div>

                    {/* Enterprise Plan */}
                    <div className="flex flex-col rounded-xl border border-gray-200 bg-[#F9FAFC] p-6 shadow-sm">
                        <h3 className="text-lg font-bold text-gray-900">Enterprise</h3>

                        <p className="mt-2 text-xs text-gray-400">
                            For teams and businesses.
                        </p>

                        <div className="mt-5">
                            <span className="text-3xl font-extrabold text-gray-900">$99</span>
                            <span className="text-xs text-gray-400"> /month</span>
                        </div>

                        <ul className="mt-6 flex-1 space-y-4">
                            {[
                                'Everything in Pro',
                                'Team collaboration',
                                'Dedicated support',
                                'Custom integrations',
                                'Advanced analytics',
                            ].map((feature) => (
                                <li key={feature} className="flex items-center gap-2 text-xs text-gray-600">
                                    <HiOutlineCheck className="shrink-0 text-emerald-500" />
                                    {feature}
                                </li>
                            ))}
                        </ul>

                        <button className="mt-8 w-full rounded-full border border-violet-600 py-3 text-sm font-bold bg-linear-to-r from-violet-600 to-purple-600 text-white transition-colors hover:bg-violet-50">
                            Contact Sales
                        </button>
                    </div>

                </div>
            </div>
        </section>
    )
}

export default Pricing
