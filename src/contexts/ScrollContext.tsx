import { createContext, useContext, useRef, useState, useCallback, useEffect, ReactNode } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

interface ScrollContextType {
  sectionRefs: {
    hero: React.RefObject<HTMLElement>
    services: React.RefObject<HTMLElement>
    offers: React.RefObject<HTMLElement>
    team: React.RefObject<HTMLElement>
    contact: React.RefObject<HTMLElement>
  }
  scrollTo: (id: string) => void
  setPendingScroll: (id: string | null) => void
  pendingScroll: string | null
}

const ScrollContext = createContext<ScrollContextType | undefined>(undefined)

export const useScrollContext = () => {
  const context = useContext(ScrollContext)
  if (!context) {
    throw new Error('useScrollContext must be used within ScrollProvider')
  }
  return context
}

interface ScrollProviderProps {
  children: ReactNode
}

export const ScrollProvider = ({ children }: ScrollProviderProps) => {
  const navigate = useNavigate()
  const location = useLocation()
  
  // Individual refs for each section
  const sectionRefs = {
    hero: useRef<HTMLElement>(null),
    services: useRef<HTMLElement>(null),
    offers: useRef<HTMLElement>(null),
    team: useRef<HTMLElement>(null),
    contact: useRef<HTMLElement>(null),
  }

  // Pending scroll state
  const [pendingScroll, setPendingScroll] = useState<string | null>(null)

  // Scroll to a section
  const scrollTo = useCallback((id: string) => {
    if (location.pathname !== '/') {
      // Not on home page - navigate and set pending scroll
      setPendingScroll(id)
      navigate('/')
      return
    }

    // On home page - scroll directly
    const ref = sectionRefs[id as keyof typeof sectionRefs]
    if (ref?.current) {
      const navbarHeight = 64 // Height of fixed navbar (h-16 = 4rem = 64px)
      const elementPosition = ref.current.getBoundingClientRect().top + window.pageYOffset
      const offsetPosition = elementPosition - navbarHeight

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      })
    }
  }, [navigate, location.pathname, sectionRefs])

  // Handle pending scroll after navigation
  useEffect(() => {
    if (pendingScroll && location.pathname === '/') {
      // Wait for next frame to ensure DOM is fully rendered
      requestAnimationFrame(() => {
        setTimeout(() => {
          const ref = sectionRefs[pendingScroll as keyof typeof sectionRefs]
          if (ref?.current) {
            const navbarHeight = 64 // Height of fixed navbar (h-16 = 4rem = 64px)
            const elementPosition = ref.current.getBoundingClientRect().top + window.pageYOffset
            const offsetPosition = elementPosition - navbarHeight

            window.scrollTo({
              top: offsetPosition,
              behavior: 'smooth'
            })
            setPendingScroll(null)
          } else {
            // If ref not ready, try again after a longer delay
            setTimeout(() => {
              const retryRef = sectionRefs[pendingScroll as keyof typeof sectionRefs]
              if (retryRef?.current) {
                const navbarHeight = 64
                const elementPosition = retryRef.current.getBoundingClientRect().top + window.pageYOffset
                const offsetPosition = elementPosition - navbarHeight

                window.scrollTo({
                  top: offsetPosition,
                  behavior: 'smooth'
                })
                setPendingScroll(null)
              }
            }, 300)
          }
        }, 150)
      })
    }
  }, [pendingScroll, location.pathname, sectionRefs])

  return (
    <ScrollContext.Provider
      value={{
        sectionRefs,
        scrollTo,
        setPendingScroll,
        pendingScroll,
      }}
    >
      {children}
    </ScrollContext.Provider>
  )
}

