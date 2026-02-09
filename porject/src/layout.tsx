import { Outlet } from 'react-router-dom'
import { ThemeProvider } from './contexts/theme-context'
import Header from './components/header'
import { SidebarProvider } from './contexts/sideBar-context'

function Layout() {
  return (
    <div className="layout-container">
        <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
        <SidebarProvider>
        <Header />
          <main className="">
            <div>
                <Outlet />
            </div>
        </main>
        <footer className="border-t text-sm text-gray-500 text-center">
            &copy; 2026 IoT83
        </footer>
        </SidebarProvider>
        </ThemeProvider>
    </div>
  )
}

export default Layout