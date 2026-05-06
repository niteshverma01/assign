import { create } from 'zustand'

const useNavigationStore = create((set) => ({
  activeSection: 'arrival',
  isSectionHubOpen: false,
  isSidebarMinimized: false,
  
  setActiveSection: (section) => set({ activeSection: section }),
  toggleSectionHub: () => set((state) => ({ isSectionHubOpen: !state.isSectionHubOpen })),
  closeSectionHub: () => set({ isSectionHubOpen: false }),
  toggleSidebar: () => set((state) => ({ isSidebarMinimized: !state.isSidebarMinimized })),
}))

export default useNavigationStore
