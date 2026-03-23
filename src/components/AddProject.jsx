import React, { useContext, useEffect } from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { addProjectApi } from '../services/allApi';
import { addResponseContext } from '../context/Contextshare';


function AddProject() {
  const [addProject, setAddProject] = useState({
    title: "",
    language: "",
    github: "",
    website: "",
    overview: "",
    projectImg: ""
  })
  const [preview, setPreview] = useState("")
  const [show, setShow] = useState(false);
  const [key,setKey] =useState(false)
  const{setAddResponse}=useContext(addResponseContext)

  console.log(addProject);


  const handleClose = () => {
    setShow(false);
    handleClear()
  }
  const handleShow = () => setShow(true);

  const handleFile = (e) => {
    /* console.log(e.target.files[0]); */
    setAddProject({ ...addProject, projectImg: e.target.files[0] })
  }

  const handleClear = () => {
    setAddProject({
      title: "",
      language: "",
      github: "",
      website: "",
      overview: "",
      projectImg: ""
    })
    setPreview("")

    if (key==false) {
      setKey(true)
    }
    else{
      setKey(false)
    }

  }

  const handleAdd =async()=>{
    const {title,language,github,website,overview,projectImg} = addProject

    if (!title || !language|| !github || !website || !overview || !projectImg) {
      alert('please fill the form completly')
    }
    else{

      const reqBody = new FormData()
      reqBody.append("title",title)
      reqBody.append("language",language)
      reqBody.append("github",github)
      reqBody.append("website",website)
      reqBody.append("overview",overview)
      reqBody.append("projectImg",projectImg)

      const token = sessionStorage.getItem('token')

      if (token) {
        const reqHeader ={
          "Content-Type":"multipart/form-data",
          "Authorization": `Bearer ${token}`
        }
        const result =await addProjectApi(reqBody,reqHeader)
      console.log(result);

      if (result.status==200) {
        setAddResponse(result.data)
        alert('Project added successfully')
        handleClose()
      }
      else{
        alert('Something went wrong')
        handleClose()
      }
      }     
      
    }
  }

  useEffect(() => {
    if (addProject.projectImg) {
      setPreview(URL.createObjectURL(addProject.projectImg))
    }

  }, [addProject.projectImg])


  return (
    <>
      <button className='btn btn-success rounded-0' onClick={handleShow}>Add Project</button>

      <Modal show={show} onHide={handleClose} animation={false} size='lg' centered>
        <Modal.Header closeButton>
          <Modal.Title className='text-success'>Add Project</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="row">
            <div className="col-md-6">
              <label htmlFor='projImg'>
                <input type="file" id='projImg' style={{ display: 'none' }} key={key} onChange={(e) => handleFile(e)} />
                <img src={preview ? preview : "https://m.media-amazon.com/images/I/71sKzRQtXtL.png"} alt="no img" className='w-100' />
              </label>
            </div>
            <div className="col-md-6 mt-4">
              <form action="">
                <input type="text" placeholder='Title' className='form-control mb-3' value={addProject.title} onChange={(e) => setAddProject({ ...addProject, title: e.target.value })} />
                <input type="text" placeholder='Language' className='form-control mb-3' value={addProject.language} onChange={(e) => setAddProject({ ...addProject, language: e.target.value })} />
                <input type="text" placeholder='Github' className='form-control mb-3' value={addProject.github} onChange={(e) => setAddProject({ ...addProject, github: e.target.value })} />
                <input type="text" placeholder='Website' className='form-control mb-3' value={addProject.website} onChange={(e) => setAddProject({ ...addProject, website: e.target.value })} />
                <textarea placeholder='overview' className='form-control' rows={5} value={addProject.overview} onChange={(e) => setAddProject({ ...addProject, overview: e.target.value })}></textarea>
              </form>
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="warning" onClick={handleClear}>
            Cancel
          </Button>
          <Button variant="success" onClick={handleAdd}>
            Add
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  )
}

export default AddProject