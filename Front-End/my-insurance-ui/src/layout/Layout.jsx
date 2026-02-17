import Navbar from "../components/navbar/Navbar"
import Sidebar from "../components/sidebar/Sidebar";
import './Layout.css'

function Layout({children,setIsLoggedIn}) {
    const user = JSON.parse(localStorage.getItem("user"))
    console.log(user)
    return(
        <div className="layout-container">
             <Sidebar role={user.role}  />
             <div className="content-area">
                  <Navbar role={user.role} username={user.userName}  setIsLoggedIn={setIsLoggedIn}/>
                  <div className="page-content">
                    {children}
                  </div>
             </div>

                   

</div>
    )
}

export default Layout; 