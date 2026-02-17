import { NavLink } from 'react-router-dom';
import roleMenus from '../../config/roleMenus';
import './Sidebar.css'

function Siderbar({role}){
const menu = roleMenus[role]



    return(
<div  className='sidebar'>
    <h2 className='sidebar-title'>Insurance System</h2>
    <ul className='menu-list'>
        {menu.map((item)=>(
            <li key={item.path}>
                <NavLink to={item.path} className={({isActive})=>isActive ? "menu-item active":"menu-item"}>
                  {item.label}
                </NavLink>
            </li>
        ))}
    </ul>

</div>
    )

}

export default Siderbar;