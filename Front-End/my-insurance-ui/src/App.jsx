import { useContext, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
// import './App.css'
import LoginScreen from './Pages/Login/Login'
import Layout from './layout/Layout'
import Dashboard from './Pages/DashBoard/Dashboard'
import { Route, Routes } from 'react-router-dom'
import Policies from './Pages/Policies/PolicyView'
import CreatePolicy from './Pages/Policies/CreatePolicies'
import ClaimsDashboard from './Pages/Claims/ClaimsDashboard'
import ClaimsList from './Pages/Claims/ClaimsList'
import CreateClaim from './Pages/Claims/CreateClaim'
import ReinsuranceDashboard from './Pages/Reinsurance/Reins_dashboard'
import TreatyList from './Pages/Reinsurance/TreatyListy'
import CreateTreaty from './Pages/Reinsurance/CreateTreaty'
import AdminDashboard from './Pages/Admin/Admin_dashboard'
import AdminUserManagement from './Pages/Admin/UserManagement'
import { AuthContext } from './auth/authContext'


function App() {
   const { isLoggedIn, logout } = useContext(AuthContext);

  return (
    <>
    
     {!isLoggedIn? <LoginScreen/> :(
     <Layout  setIsLoggedIn={logout}>
      <Routes>
          <Route path="/underwriter/dashboard" element={<Dashboard />} />
          <Route path="/policies" element={<Policies />} />
          <Route path="/create-policies" element={<CreatePolicy />} />
          <Route path="/claims_adjuster/dashboard" element={<ClaimsDashboard />} />
           <Route path="/claims/list" element={<ClaimsList />} />
            <Route path="/claims/create" element={<CreateClaim />} />
             <Route path="/reinsurance_manager/dashboard" element={<ReinsuranceDashboard/>} />
             <Route path="/reinsurance/treaties" element={<TreatyList/>} />
             <Route path="/reinsurance/allocation" element={<CreateTreaty/>} />
             <Route path="/admin/dashboard" element={<AdminDashboard/>} />
             <Route path="/admin/user" element={<AdminUserManagement/>} />

    
        </Routes>
     </Layout>)}
      
    </>
  )
}


export default App
