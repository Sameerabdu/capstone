import { useNavigate } from 'react-router-dom'
import './Navbar.css'

function Navbar({setIsLoggedIn ,username}){
      const navigate = useNavigate()
const handleLogout = ()=>{
localStorage.clear()
setIsLoggedIn(false)
navigate("/")

}
    return (
        <div className="navbar">
            <h3>DashBoard</h3>
            <div className="nav-right">
                <span>{username}</span>
                < button className="logout-btn" onClick={handleLogout} >Logout</button>
            </div>
        </div>
    ) 
}


export default Navbar