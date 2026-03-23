
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Dashboard from './pages/Dashboard'
import Auth from './pages/Auth'
import Home from './pages/Home'
import Footer from './components/Footer'
import PageNotFound from './pages/PageNotFound'
import Project from './pages/Project'
import { useContext } from 'react'
import { isLoginAuthContext } from './context/Contextshare'

function App() {
  const {isLoginStatus} =useContext(isLoginAuthContext)


  return (
    <>

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/register' element={<Auth register/>} />
        <Route path='/login' element={<Auth />} />
        <Route path='/dashboard' element={isLoginStatus?<Dashboard/> : <PageNotFound/>} />
        <Route path='/project' element={<Project />} />
        <Route path='*' element={<PageNotFound />} />

      </Routes>
      <Footer />

    </>
  )
}

export default App
