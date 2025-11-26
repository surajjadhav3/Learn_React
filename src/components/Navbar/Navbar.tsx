import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useScrollToSection } from '../../hooks/useScrollToSection'
import { SECTION_IDS } from '../../utils/constants'

const Navbar = () => {
  const { scrollTo } = useScrollToSection()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, sectionId?: string) => {
    if (sectionId) {
      e.preventDefault()
      scrollTo(sectionId)
      setIsMobileMenuOpen(false)
    }
  }

  const handlePageNavClick = () => {
    setIsMobileMenuOpen(false)
  }

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link 
              to="/" 
              className="text-2xl font-bold text-gray-800 no-underline hover:text-gray-900"
              onClick={handlePageNavClick}
            >
              Photo Studio
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <Link
                to="/"
                onClick={(e) => handleNavClick(e, SECTION_IDS.HERO)}
                className="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium no-underline transition-colors"
              >
                Home
              </Link>
              <Link
                to="/"
                onClick={(e) => handleNavClick(e, SECTION_IDS.SERVICES)}
                className="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium no-underline transition-colors"
              >
                Services
              </Link>
              <Link
                to="/"
                onClick={(e) => handleNavClick(e, SECTION_IDS.OFFERS)}
                className="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium no-underline transition-colors"
              >
                Offers
              </Link>
              <Link
                to="/about"
                onClick={handlePageNavClick}
                className="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium no-underline transition-colors"
              >
                About
              </Link>
              <Link
                to="/team"
                onClick={handlePageNavClick}
                className="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium no-underline transition-colors"
              >
                Team
              </Link>
              <Link
                to="/faq"
                onClick={handlePageNavClick}
                className="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium no-underline transition-colors"
              >
                FAQs
              </Link>
              <Link
                to="/contact"
                onClick={handlePageNavClick}
                className="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium no-underline transition-colors"
              >
                Contact
              </Link>
              <Link
                to="/get-quote"
                onClick={handlePageNavClick}
                className="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium no-underline transition-colors"
              >
                Get Quote
              </Link>
              <Link
                to="/albums"
                onClick={handlePageNavClick}
                className="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium no-underline transition-colors"
              >
                Albums
              </Link>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-gray-900 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-gray-500"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {!isMobileMenuOpen ? (
                <svg
                  className="block h-6 w-6"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              ) : (
                <svg
                  className="block h-6 w-6"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
            <Link
              to="/"
              onClick={(e) => handleNavClick(e, SECTION_IDS.HERO)}
              className="text-gray-700 hover:text-gray-900 hover:bg-gray-100 block px-3 py-2 rounded-md text-base font-medium no-underline"
            >
              Home
            </Link>
            <Link
              to="/"
              onClick={(e) => handleNavClick(e, SECTION_IDS.SERVICES)}
              className="text-gray-700 hover:text-gray-900 hover:bg-gray-100 block px-3 py-2 rounded-md text-base font-medium no-underline"
            >
              Services
            </Link>
            <Link
              to="/"
              onClick={(e) => handleNavClick(e, SECTION_IDS.OFFERS)}
              className="text-gray-700 hover:text-gray-900 hover:bg-gray-100 block px-3 py-2 rounded-md text-base font-medium no-underline"
            >
              Offers
            </Link>
            <Link
              to="/about"
              onClick={handlePageNavClick}
              className="text-gray-700 hover:text-gray-900 hover:bg-gray-100 block px-3 py-2 rounded-md text-base font-medium no-underline"
            >
              About
            </Link>
            <Link
              to="/team"
              onClick={handlePageNavClick}
              className="text-gray-700 hover:text-gray-900 hover:bg-gray-100 block px-3 py-2 rounded-md text-base font-medium no-underline"
            >
              Team
            </Link>
            <Link
              to="/faq"
              onClick={handlePageNavClick}
              className="text-gray-700 hover:text-gray-900 hover:bg-gray-100 block px-3 py-2 rounded-md text-base font-medium no-underline"
            >
              FAQs
            </Link>
            <Link
              to="/contact"
              onClick={handlePageNavClick}
              className="text-gray-700 hover:text-gray-900 hover:bg-gray-100 block px-3 py-2 rounded-md text-base font-medium no-underline"
            >
              Contact
            </Link>
            <Link
              to="/get-quote"
              onClick={handlePageNavClick}
              className="text-gray-700 hover:text-gray-900 hover:bg-gray-100 block px-3 py-2 rounded-md text-base font-medium no-underline"
            >
              Get Quote
            </Link>
            <Link
              to="/albums"
              onClick={handlePageNavClick}
              className="text-gray-700 hover:text-gray-900 hover:bg-gray-100 block px-3 py-2 rounded-md text-base font-medium no-underline"
            >
              Albums
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
