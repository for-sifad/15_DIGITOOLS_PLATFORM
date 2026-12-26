
import { HiOutlinePlay, HiOutlineArrowRight } from 'react-icons/hi'
import banner from '../../assets/banner.png';

function Hero() {
    return (
        <section className="w-full bg-white">
            <div className="mx-auto flex min-h-96 w-[86%] max-w-7xl flex-col-reverse items-center gap-10 py-14 md:flex-row md:gap-12 md:py-16">

                {/* Hero Content */}
                <div className="flex flex-col items-center text-center md:items-start md:text-left">

                    {/* Badge */}
                    <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-violet-50 px-3 py-1.5 text-xs font-semibold text-[#5633c7]">
                        <span className="h-1.5 w-1.5 rounded-full bg-violet-600"></span>
                        New: AI-Powered Tools Available
                    </div>

                    {/* Heading */}
                    <h1 className="max-w-xl text-4xl font-extrabold leading-[1.15] tracking-tight text-[#24252f] sm:text-5xl lg:text-[54px]">
                        Supercharge Your Digital Workflow
                    </h1>

                    {/* Description */}
                    <p className="mt-4 max-w-lg text-sm leading-7 text-gray-500 sm:text-base">
                        Access premium AI tools, design assets, templates, and productivity
                        software, all in one place. Start creating faster today.
                    </p>

                    <p className="mt-1 text-sm text-gray-500">
                        Explore Products
                    </p>

                    {/* CTA Buttons */}
                    <div className="mt-6 flex flex-wrap items-center justify-center gap-3 md:justify-start">

                        <a
                            href="#products"
                            className="group flex h-11 items-center gap-2 rounded-full bg-[#5a39dc] px-5 text-sm font-bold text-white no-underline transition-all duration-200 hover:bg-[#4828c7] hover:shadow-lg hover:shadow-violet-500/20"
                        >
                            Explore Products
                            <HiOutlineArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </a>

                        <a
                            href="#demo"
                            className="flex h-11 items-center gap-2 rounded-full border border-[#5a39dc] px-5 text-sm font-semibold text-[#5633c7] no-underline transition-colors hover:bg-violet-50"
                        >
                            <HiOutlinePlay className="h-4 w-4" />
                            Watch Demo
                        </a>

                    </div>
                </div>

                {/* Hero Image */}
                <div className="flex w-full items-center justify-center md:justify-end">
                    <div className="w-full max-w-96 overflow-hidden rounded-lg bg-gray-50">
                        <img
                            src={banner}
                            alt="AI powered digital workflow"
                            className="h-full w-full object-cover"
                        />
                    </div>
                </div>

            </div>
        </section>
    )
}

export default Hero
