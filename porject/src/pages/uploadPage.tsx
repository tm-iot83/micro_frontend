import { lazy } from "react";
import Sidebar from "../components/sidebar";
import { useSidebar } from "../contexts/sideBar-context";
const Upload = lazy(() => import("app3/upload"));




export default function UploadPage() {
    const { toggleSidebar } = useSidebar();
    return (
        <div className="flex">
             <Sidebar/>
            <div className="flex button side-button">
                <button  onClick={toggleSidebar}><i className="fa-solid fa-sidebar"></i></button>
            </div>
            <Upload/>
        </div>
    )
}