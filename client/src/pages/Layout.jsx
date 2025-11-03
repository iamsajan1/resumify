import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { useSelector} from 'react-redux'
import { Loader, Loader2 } from 'lucide-react'
import Login from './Login'
import LoadingScreen from '../components/LoadingScreen.jsx'
const Layout = () => {
  const{user, loading}= useSelector(state=>state.auth)
  if(loading){
    return <LoadingScreen/>
  
  }
  return (
    <div>
      {user?(<div className='min-h-screen bg-gray-50'>
        <Navbar/>
        <Outlet/>
      </div>):(<Login/>)}
      
    </div>
  )
}

export default Layout