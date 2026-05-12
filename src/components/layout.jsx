import { Outlet } from "react-router-dom";
import Navbar from './navbar';

function Layout(){
    return (
        <>
        <Navbar />
        <div className="container-fluid p-0">
            <Outlet />
        </div>
        </>
    )
}

export default Layout