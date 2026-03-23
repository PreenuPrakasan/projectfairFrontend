import { faFacebook, faInstagram, faLinkedin, faStackOverflow, faTwitter, faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'
import { Link } from 'react-router-dom'
faLinkedin

function Footer() {
  return (
    <>
      <div className="container-fluid bg-success p-5">
        <div className="row">
          <div className="col-md-4">
            <h3 className='text-light'> <FontAwesomeIcon icon={faStackOverflow} className='me-2' />Project Fair </h3>
            <p className='mt-3' style={{ textAlign: 'justify' }}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Temporibus sapiente itaque repellat maxime similique enim eaque explicabo nostrum doloremque numquam atque, magni modi, alias vel! Laudantium atque qui quo voluptatum?</p>
          </div>
          <div className="col-md-2 d-md-flex justify-content-center align-items-center flex-column">
            <div>
              <h3 className='text-light'>Links</h3>
              <Link to={'/'} style={{color:'black'}}><p className='mt-3'>Home</p></Link>
              <Link to={'/project'} style={{color:'black'}}><p>Project</p></Link>
              <Link to={'/dashboard'} style={{color:'black'}}><p>Dashboard</p></Link>
            </div>
          </div>
          <div className="col-md-2 d-md-flex justify-content-center align-items-center flex-column">
            <div>
              <h3 className='text-light'>Guides</h3>
              <p className='mt-3'>React</p>
              <p>Bootstrap</p>
              <p>Bootswatch</p>
            </div>
          </div>
          <div className="col-md-4">
            <h3 className='text-light'>Contact Us</h3>
            <div className='d-flex mt-3'>
              <input type="text" placeholder='Email id' className='form-control rounded-0' />
              <button className='btn btn-warning rounded-0'>Subscribe</button>
            </div>
            <div className="d-flex justify-content-between mt-4 text-light">
              <FontAwesomeIcon icon={faFacebook} className='fa-2x'/>
              <FontAwesomeIcon icon={faInstagram} className='fa-2x'/>
              <FontAwesomeIcon icon={faTwitter} className='fa-2x'/>
              <FontAwesomeIcon icon={faWhatsapp} className='fa-2x'/>
              <FontAwesomeIcon icon={faLinkedin} className='fa-2x'/>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Footer