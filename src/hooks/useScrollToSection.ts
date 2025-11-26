import { useScrollContext } from '../contexts/ScrollContext'

// Re-export the hook for backward compatibility
export const useScrollToSection = () => {
  return useScrollContext()
}
