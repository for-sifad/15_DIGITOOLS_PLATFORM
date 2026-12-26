
import { useState } from 'react'
import {
  HiOutlineShoppingCart,
  HiOutlineMenuAlt3,
  HiOutlineX,
} from 'react-icons/hi'

const navLinks = [
  { label: 'Products', href: '#products' },
  { label: 'Features', href: '#features' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'FAQ', href: '#faq' },
]

const linkStyle =
  'whitespace-nowrap text-sm font-semibold leading-none text-[#191a1f] no-underline transition-colors duration-200 hover:text-[#5633c7]'

function Navbar({ carts }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <header className="relative z-50 w-full border-b border-gray-200 bg-white">
      <div className="relative mx-auto flex h-16 w-[92%] max-w-7xl items-center justify-between md:w-[85%]">

        {/* Logo */}
        <a
          href="/"
          aria-label="DigiTools home"
          className="flex shrink-0 text-2xl font-extrabold leading-none tracking-tight no-underline"
        >
          <span className="text-[#5633c7]">Digi</span>
          <span className="text-[#3f43c8]">Tools</span>
        </a>

        {/* Desktop Navigation */}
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

        {/* Desktop Actions */}
        <div className="ml-auto hidden items-center gap-3 md:flex">
          <div className='relative'>
            <CartButton />
            {
              carts.length > 0 && <div className='absolute top-0 right-0 text-xs bg-red-500 text-white w-4 flex justify-center items-center rounded-full'>{carts.length}</div>
            }
          </div>

          <a
            href="#login"
            className="text-sm font-bold leading-none text-[#191a1f] no-underline"
          >
            Login
          </a>

          <GetStartedButton />
        </div>

        {/* Mobile Actions */}
        <div className="ml-auto flex items-center gap-3 md:hidden">
          <CartButton />

          <button
            type="button"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="grid h-10 w-10 place-items-center rounded-lg border border-gray-200 bg-white text-[#191a1f] transition-colors hover:bg-gray-50"
          >
            {isMenuOpen ? (
              <HiOutlineX className="h-6 w-6" />
            ) : (
              <HiOutlineMenuAlt3 className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div
        id="mobile-navigation"
        className={`absolute left-0 top-full w-full border-b border-gray-200 bg-white shadow-lg transition-all duration-300 md:hidden ${isMenuOpen
          ? 'visible translate-y-0 opacity-100'
          : 'invisible -translate-y-2 opacity-0 pointer-events-none'
          }`}
      >
        <nav
          aria-label="Mobile navigation"
          className="mx-auto flex w-[92%] flex-col py-3"
        >
          {navLinks.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              onClick={closeMenu}
              className="border-b border-gray-100 py-3 text-sm font-semibold text-[#191a1f] no-underline transition-colors hover:text-[#5633c7] last:border-0"
            >
              {label}
            </a>
          ))}

          <div className="flex items-center gap-4 pt-4">
            <a
              href="#login"
              onClick={closeMenu}
              className="flex h-10 flex-1 items-center justify-center rounded-xl border border-gray-200 text-sm font-bold text-[#191a1f] no-underline transition-colors hover:bg-gray-50"
            >
              Login
            </a>

            <a
              href="#start"
              onClick={closeMenu}
              className="flex h-10 flex-1 items-center justify-center rounded-xl bg-[#5a39dc] text-sm font-extrabold text-white no-underline transition-colors hover:bg-[#4828c7]"
            >
              Get Started
            </a>
          </div>
        </nav>
      </div>
    </header>
  )
}

function CartButton() {
  return (
    <button
      type="button"
      aria-label="Shopping cart"
      className="grid h-10 w-8 shrink-0 place-items-center border-0 bg-transparent p-0 text-[#24252a]"
    >
      <HiOutlineShoppingCart className="h-5 w-5" />
    </button>
  )
}

function GetStartedButton() {
  return (
    <a
      href="#start"
      className="flex h-10 shrink-0 items-center justify-center whitespace-nowrap rounded-3xl bg-[#5a39dc] px-4 text-sm font-extrabold leading-none text-white no-underline transition-colors hover:bg-[#4828c7]"
    >
      Get Started
    </a>
  )
}

export default Navbar
