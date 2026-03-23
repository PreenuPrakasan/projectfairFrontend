import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import MyProject from '../components/MyProject'
import Profile from '../components/Profile'

function Dashboard() {

  const [userName,setUserName]=useState("")

  useEffect(()=>{
   if (sessionStorage.getItem('existingUser')) {
    setUserName(JSON.parse(sessionStorage.getItem('existingUser')).username)
   }
  },[])

  return (
    <>
    <Header/>
    <div className="container-fluid">
      <h3 className='my-4 ms-3'>Welcome <span className='text-warning'>{userName}</span></h3>
      <div className='row mt-5'>
        <div className="col-md-8 px-md-5">
          <MyProject/>
        </div>
        <div className="col-md-4 px-md-5">
          <Profile/>
        </div>

      </div>
    </div>
    </>
  )
}

export default Dashboard