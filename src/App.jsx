import { useState } from 'react'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import { Outlet } from 'react-router-dom'
import UserContextProvider from './Context/UserContextProvider'
import Login from './components/UserAuth/login'
import Profile from './components/UserAuth/Profile'
import './App.css'
import { ThemeProvider } from './Context/Theme'
import { useEffect } from 'react'
import Card from './components/ThemeCard/Card'
import Theme from './components/ThemeCard/Theme'


function App() {
  const [thememode, setTheme] = useState("light")

   const darktheme=()=>{
    setTheme("dark")
   }
    const lighttheme=()=>{
      setTheme("light")
    }
useEffect(()=>{
  document.querySelector("html").classList.remove("light","dark");
  document.querySelector("html").classList.add(thememode);
},[thememode])
  return (
    <>
    <div className='flex justify-center items-center h-screen '>
    <ThemeProvider value={{thememode ,darktheme, lighttheme}}>
      <div className=' w-80 border-2 rounded-2xl p-2.5'>
        <div className=' text-right m-1.5'>
<Theme/>
</div>
<div className=' w-full border-2 border-e-indigo-400 rounded-2xl m-1.5'>
<Card/>
</div>

</div>
    </ThemeProvider>
    </div>

    {/* <UserContextProvider>
      <Login/>
      <Profile/>
      
    </UserContextProvider> */}

      {/* <Header/>
      <Outlet/>
      <Footer/> */}
    </>
  )
}

export default App
