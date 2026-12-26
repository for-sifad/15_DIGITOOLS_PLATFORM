
import { HiOutlineShoppingCart } from 'react-icons/hi'

const navLinks = [
  { label: 'Products', href: '#products' },
  { label: 'Features', href: '#features' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'FAQ', href: '#faq' },
]

const linkStyle =
  'whitespace-nowrap text-sm font-semibold leading-none text-[#191a1f] no-underline'

function Navbar() {
  return (
    <header className="h-16 w-full border-b border-gray-200 bg-white">
      <div className="relative mx-auto flex h-full w-[85%] max-w-7xl items-center">

        {/* Logo */}
        <a
          href="/"
          aria-label="DigiTools home"
          className="flex shrink-0 text-2xl font-extrabold leading-none tracking-tight no-underline"
        >
          <span className="text-[#5633c7]">Digi</span>
          <span className="text-[#3f43c8]">Tools</span>
        </a>

        {/* Navigation Links */}
        <nav
          aria-label="Main navigation"
          className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-6 md:flex"
        >
          {navLinks.map(({ label, href }) => (
            <a key={label} href={href} className={linkStyle}>
              {label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="ml-auto flex items-center gap-3">

          <button
            type="button"
            aria-label="Shopping cart"
            className="grid h-10 w-8 place-items-center border-0 bg-transparent p-0 text-[#24252a]"
          >
            <HiOutlineShoppingCart className="h-5 w-5" />
          </button>

          <a href="#login" className="text-sm font-bold leading-none text-[#191a1f] no-underline">
            Login
          </a>

          <a
            href="#start"
            className="flex h-10 items-center justify-center whitespace-nowrap rounded-3xl bg-[#5a39dc] px-4 text-sm font-extrabold leading-none text-white no-underline"
          >
            Get Started
          </a>

        </div>
      </div>
    </header>
  )
}

export default Navbar
