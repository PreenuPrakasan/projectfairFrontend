
import { faStackOverflow } from '@fortawesome/free-brands-svg-icons'
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useContext, useEffect, useState } from 'react'
import { Col, Row } from 'react-bootstrap'
import { Link, useNavigate } from 'react-router-dom'
import { loginApi, registerApi } from '../services/allApi'
import { isLoginAuthContext } from '../context/Contextshare'


function Auth({ register }) {

  const [userDetails, setUserDetails] = useState({
    username: "",
    email: "",
    password: ""
  })
  const navigate = useNavigate()

  const {setIsLoginStatus} =useContext(isLoginAuthContext)


  const handleRegister = async (e) => {
    e.preventDefault()
    const { username, email, password } = userDetails
    if (!username || !email || !password) {
      alert('please fill the form completely')

    }
    else {
      const result = await registerApi(userDetails)
      console.log(result);
      if (result.status == 200) {
        alert('registration successful')
        setUserDetails({
          username: "",
          email: "",
          password: ""
        })
        navigate('/login')
      }
      else {
        alert('something went wrong')
        setUserDetails({
          username: "",
          email: "",
          password: ""
        })
      }
    }

  }
  console.log(userDetails);


  const handleLogin = async (e) => {
    e.preventDefault()
    const { email, password } = userDetails
    if (!email || !password) {
      console.log('Please fill the form completly');
    }
    else {
      const result = await loginApi({ email, password })
      console.log(result);
      if (result.status == 200) {
        console.log('login successfull');
        setUserDetails({
          username: "",
          email: "",
          password: ""
        })
        sessionStorage.setItem("existingUser",JSON.stringify(result.data.existingUser))
        sessionStorage.setItem("token",result.data.token)
        setIsLoginStatus(true)
        navigate('/')
      }
      else {
        console.log('something went wrong');
        setUserDetails({
          username: "",
          email: "",
          password: ""
        })

      }

    }

  }


  return (
    <>
      <div style={{ width: '100%', height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <div className='container w-75'>
          <h4><Link to={'/'} style={{ textDecoration: 'none' }} className='text-warning'><FontAwesomeIcon icon={faArrowLeft} className='me-2' />Back Home</Link></h4>
          <div className='bg-success p-3'>

            <Row>
              <Col md={6} className='p-4 d-flex justify-content-center align-items-center'><img src="https://cdn.pixabay.com/animation/2023/06/13/15/12/15-12-30-710_512.gif" alt="no image" width={'70%'} />
              </Col>

              <Col md={6} className='p-5 d-flex justify-content-center text-light'>
                <form className='w-100'>
                  <h4 className='text-center text-light'><FontAwesomeIcon icon={faStackOverflow} className='me-1 fa-2x' /> Project Fair</h4>
                  {register ? <h5 className='text-center mb-4'>Sign Up to your account</h5> :
                    <h5 className='text-center mb-4'>Sign In to your account</h5>}

                  {register && <div className="mb-3">
                    <input type="text" placeholder='Username' className='form-control rounded-0' value={userDetails.username} onChange={(e) => setUserDetails({ ...userDetails, username: e.target.value })} />
                  </div>}
                  <div className="mb-3">
                    <input type="text" placeholder='Email ID' className='form-control rounded-0' value={userDetails.email} onChange={(e) => setUserDetails({ ...userDetails, email: e.target.value })} />
                  </div>
                  <div className="mb-3">
                    <input type="text" placeholder='Password' className='form-control rounded-0' value={userDetails.password} onChange={(e) => setUserDetails({ ...userDetails, password: e.target.value })} />
                  </div>
                  <div className="mb-3">
                    {register ? <div>
                      <button type='button' className='btn btn-warning w-100 rounded-0' onClick={handleRegister}>Register</button>
                      <p>Already a User? Click here to <Link to={'/login'} className='text-danger'>Login</Link></p>
                    </div> :
                      <div>
                        <button className='btn btn-warning w-100 rounded-0' type='button' onClick={handleLogin}>Login</button>
                        <p>New   User? Click here to <Link to={'/register'} className='text-danger'>Register</Link></p>
                      </div>}
                  </div>

                </form>
              </Col>
            </Row>
          </div>
        </div>
      </div>

    </>
  )
}

export default Auth