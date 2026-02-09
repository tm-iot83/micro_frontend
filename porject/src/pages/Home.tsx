import Sidebar from "../components/sidebar"
import { useSidebar } from "../contexts/sideBar-context"

function Home() {
  const {toggleSidebar} = useSidebar(); 
  return (
    <div className="flex">
      <Sidebar />
      <button className="flex button side-button" onClick={toggleSidebar}><i className="fa-solid fa-sidebar"></i></button>
      <div>
        <h2 className="text-2xl font-semibold ">Welcome to IoT83 Dashboard</h2>
      <p className="text-gray-700">
        This is your central hub for monitoring and managing your IoT devices.
        Use the navigation to explore different sections.
      </p>
      
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 bg-white rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-medium">Device Status</h3>
          <p className="text-sm text-gray-600">All systems are currently operational.</p>
        </div>
        <div className="p-6 bg-white rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-medium">Recent Alerts</h3>
          <p className="text-sm text-gray-600">No new alerts in the last 24 hours.</p>
        </div>
      </div>
      </div>
    </div>
  )
}

export default Home
