import { faAngleDown, faAngleUp } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useEffect, useState } from 'react'
import { Collapse } from 'react-bootstrap'
import { serverUrl } from '../services/serverUrl'
import { profileUpdateProjectApi } from '../services/allApi'

function Profile() {
  const [userDetails, setUserDetails] = useState({
    username: "",
    email: "",
    password: "",
    github: "",
    linkedin: "",
    profile: ""
  })
  const [open, setOpen] = useState(false);
  const [existingImg, setExistingImg] = useState("")
  const [preview, setPreview] = useState("")
  const[updateStatus,setUpdateStatus] =useState({})

  const handleFile = (e) => {
    setUserDetails({ ...userDetails, profile: e.target.files[0] })

  }

  const handleUpdate = async () => {
    const { username, email, password, github, linkedin, profile } = userDetails
    if (!github || !linkedin) {
      alert('Please fill the form completly')
    }
    else {
      const reqBody = new FormData()
      reqBody.append("username", username)
      reqBody.append("email", email)
      reqBody.append("password", password)
      reqBody.append("github", github)
      reqBody.append("linkedin", linkedin)
      preview ? reqBody.append("profile", profile) :
        reqBody.append("profile", existingImg)

      const token = sessionStorage.getItem('token')
      if (token) {
        if (preview) {
          const reqHeader = {
            "Content-Type": "multipart/form-data",
            "Authorization": `Bearer ${token}`
          }
          const result = await profileUpdateProjectApi(reqBody, reqHeader)
          console.log(result);
          if (result.status == 200) {
            alert('profile updated successfully');
            sessionStorage.setItem("existingUser", JSON.stringify(result.data))
            setUpdateStatus(result.data)

          }
          else {
            alert('something went wrong')
            

          }


        }
        else {
          const reqHeader = {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
          }
          const result = await profileUpdateProjectApi(reqBody, reqHeader)
          console.log(result);
          if (result.status == 200) {
            alert('profile updated successfully');
            sessionStorage.setItem("existingUser", JSON.stringify(result.data))
            setUpdateStatus(result.data)

          }
          else {
            alert('something went wrong')

          }


        }
      }

    }
  }

  useEffect(() => {
    if (userDetails.profile) {
      setPreview(URL.createObjectURL(userDetails.profile))
    }
  }, [userDetails.profile])
  console.log(preview);


  useEffect(() => {
    if (sessionStorage.getItem("existingUser")) {
      const user = JSON.parse(sessionStorage.getItem("existingUser"))
      setUserDetails({ ...userDetails, username: user.username, email: user.email, password: user.password, github: user.github, linkedin: user.linkedin })
      setExistingImg(user.profile)
    }

  }, [updateStatus])

  console.log(userDetails);


  return (
    <>
      <div className="shadow p-3 mb-3" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
        <div className="d-flex mt-3">
          <h4>Profile</h4>
          <div className='ms-auto'>
            <button className='btn btn-outline-primary' onClick={() => setOpen(!open)}>{open ? <FontAwesomeIcon icon={faAngleUp} /> : <FontAwesomeIcon icon={faAngleDown} />}</button>

          </div>
        </div>

        <Collapse in={open}>
          <div>

            <div className="d-flex justify-content-center align-items-center">
              <label htmlFor='profileImg'>
                <input type="file" id='profileImg' style={{ display: 'none' }} onChange={(e) => handleFile(e)} />
                {
                  existingImg == "" ?
                    <img src={preview ? preview : "https://www.pngall.com/wp-content/uploads/5/Profile-PNG-File.png"} alt="no image" width={'180px'} height={'180px'} style={{borderRadius:'50%'}}/>
                    :
                    <img src={preview ? preview : `${serverUrl}/upload/${existingImg}`} alt="no image" width={'180px'} height={'180px'} style={{borderRadius:'50%'}} />
                }
              </label>

            </div>

            <div className="mb-3 mt-3">
              <input type="text" placeholder='Github' className='form-control' value={userDetails.github} onChange={(e) => setUserDetails({ ...userDetails, github: e.target.value })} />
            </div>
            <div className="mb-3">
              <input type="text" placeholder='LinkedIn' className='form-control' value={userDetails.linkedin} onChange={(e) => setUserDetails({ ...userDetails, linkedin: e.target.value })} />
            </div>
            <div className="mb-3">
              <button className='btn btn-success w-100' onClick={handleUpdate}>Update</button>
            </div>
          </div>
        </Collapse>



      </div>
    </>
  )
}

export default Profile