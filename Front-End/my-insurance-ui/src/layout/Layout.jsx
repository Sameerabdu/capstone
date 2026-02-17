import { useContext } from "react";
import Navbar from "../components/navbar/Navbar"
import Sidebar from "../components/sidebar/Sidebar";
import './Layout.css'
import { AuthContext } from "../auth/authContext";

function Layout({children}) {
    const { user, logout } = useContext(AuthContext);

  if (!user) return null;
    return(
        <div className="layout-container">
             <Sidebar role={user.role}  />
             <div className="content-area">
                  <Navbar role={user.role} username={user.userName} logout={logout}/>
                  <div className="page-content">
                    {children}
                  </div>
             </div>

                   

</div>
    )
}

export default Layout; 