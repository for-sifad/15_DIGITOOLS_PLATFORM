
import {
  HiOutlineUser,
  HiOutlineCube,
  HiOutlineRocketLaunch,
} from 'react-icons/hi2'

function Steps() {
  return (
    <section className="w-full bg-slate-50 px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto w-full max-w-5xl">

        {/* Section Heading */}
        <div className="text-center">
          <h2 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">
            Get Started In 3 Steps
          </h2>

          <p className="mt-2 text-xs text-gray-400 sm:text-sm">
            Start using premium digital tools in minutes, not hours.
          </p>
        </div>

        {/* Steps Cards */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {/* Step 1 */}
          <div className="relative flex flex-col items-center justify-center rounded-xl border border-gray-100 bg-white px-5 py-8 text-center shadow-sm transition-shadow hover:shadow-md">

            <span className="absolute right-3 top-3 flex items-center justify-center rounded-full bg-gradient-to-r from-violet-700 to-purple-600 p-1.5 text-xs font-bold text-white">
              01
            </span>

            <div className="flex items-center justify-center rounded-full bg-purple-100 p-4 text-violet-600">
              <HiOutlineUser className="text-3xl" />
            </div>

            <h3 className="mt-3 text-sm font-bold text-gray-900">
              Create Account
            </h3>

            <p className="mt-2 max-w-xs text-xs leading-5 text-gray-400">
              Sign up for free in seconds. No credit card required to get started.
            </p>
          </div>

          {/* Step 2 */}
          <div className="relative flex flex-col items-center justify-center rounded-xl border border-gray-100 bg-white px-5 py-8 text-center shadow-sm transition-shadow hover:shadow-md">

            <span className="absolute right-3 top-3 flex items-center justify-center rounded-full bg-gradient-to-r from-violet-700 to-purple-600 p-1.5 text-xs font-bold text-white">
              02
            </span>

            <div className="flex items-center justify-center rounded-full bg-purple-100 p-4 text-violet-600">
              <HiOutlineCube className="text-3xl" />
            </div>

            <h3 className="mt-3 text-sm font-bold text-gray-900">
              Choose Products
            </h3>

            <p className="mt-2 max-w-xs text-xs leading-5 text-gray-400">
              Browse our catalog and select the tools that fit your needs.
            </p>
          </div>

          {/* Step 3 */}
          <div className="relative flex flex-col items-center justify-center rounded-xl border border-gray-100 bg-white px-5 py-8 text-center shadow-sm transition-shadow hover:shadow-md sm:col-span-2 lg:col-span-1">

            <span className="absolute right-3 top-3 flex items-center justify-center rounded-full bg-gradient-to-r from-violet-700 to-purple-600 p-1.5 text-xs font-bold text-white">
              03
            </span>

            <div className="flex items-center justify-center rounded-full bg-purple-100 p-4 text-violet-600">
              <HiOutlineRocketLaunch className="text-3xl" />
            </div>

            <h3 className="mt-3 text-sm font-bold text-gray-900">
              Start Creating
            </h3>

            <p className="mt-2 max-w-xs text-xs leading-5 text-gray-400">
              Download and start using your premium tools immediately.
            </p>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Steps
