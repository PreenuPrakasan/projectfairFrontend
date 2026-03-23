import { faPenToSquare } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React, { useContext, useEffect } from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { serverUrl } from '../services/serverUrl';
import { editUserProjectApi } from '../services/allApi';
import { editResponseContext } from '../context/Contextshare';

function EditProject({ project }) {
  console.log(project);
  const{setEditResponse}= useContext(editResponseContext)
  const [editProject, setEditProject] = useState({
    title: project.title,
    language: project.language,
    github: project.github,
    website: project.website,
    overview: project.overview,
    projectImg: ""
  })
  const [show, setShow] = useState(false);
  const [key, setKey] = useState(false)
  const handleClose = () => {
    setShow(false);
    handleClear()
  }
  const handleShow = () => setShow(true);
  const [preview, setPreview] = useState("")

  const handleFile = (e) => {
    /* console.log(e.target.files[0]); */
    setEditProject({ ...editProject, projectImg: e.target.files[0] })
  }
  console.log(editProject);

  const handleClear = () => {
    setEditProject({
      title: project.title,
      language: project.language,
      github: project.github,
      website: project.website,
      overview: project.overview,
      projectImg: ""
    })
    setPreview("")

    if (key == false) {
      setKey(true)
    }
    else {
      setKey(false)
    }

  }

  const handleEdit =async()=>{
    const {title, language, github, website, overview, projectImg} = editProject //inorder to access titile, language... from editProject state
    if (!title|| !language || !github ||!website||!overview) {
      alert('Please fill the form completly')
    }
    else{
      const reqBody = new FormData()
      reqBody.append("title",title)
      reqBody.append("language",language)
      reqBody.append("github",github)
      reqBody.append("website",website)
      reqBody.append("overview",overview)
      preview?reqBody.append("projectImg",projectImg):reqBody.append("projectImg", project.projectImg)

      const token = sessionStorage.getItem("token")

      if (token) {
        if(preview){
          const reqHeader ={
            "Content-Type" :"multipart/form-data",
            "Authorization":`Bearer ${token}`
          }
          const result = await editUserProjectApi(project._id,reqBody,reqHeader)
          console.log(result);

          if (result.status=200) {
            console.log('Edited successfully');
            handleClose()
            setEditResponse(result.data)
            
          }
          else{
            console.log('something went wrong');
            handleClose()
            
          }
          
        }
        else{
          const reqHeader ={
            "Content-Type" :"application/json",
            "Authorization":`Bearer ${token}`
          }
          const result = await editUserProjectApi(project._id,reqBody,reqHeader)
          console.log(result);

          if (result.status=200) {
            alert('Edited successfully');
            handleClose()
            setEditResponse(result.data)
            
          }
          else{
            alert('something went wrong');
            handleClose()
            
          }

        }
      }

    }

  }


  useEffect(() => {
    if (editProject.projectImg) {
      setPreview(URL.createObjectURL(editProject.projectImg))
    }

  }, [editProject.projectImg])
  return (
    <>
      <FontAwesomeIcon icon={faPenToSquare} className='text-info' onClick={handleShow} />
      <Modal show={show} onHide={handleClose} animation={false} size='lg' centered>
        <Modal.Header closeButton>
          <Modal.Title className='text-success'>Edit Project</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="row">
            <div className="col-md-6">
              <label htmlFor='projImg'>
                <input type="file" id='projImg' style={{ display: 'none' }} key={key} onChange={(e) => handleFile(e)} />
                <img src={preview ? preview : `${serverUrl}/upload/${project?.projectImg}`} alt="no img" className='w-100' />
              </label>
            </div>
            <div className="col-md-6 mt-4">
              <form action="">
                <input type="text" placeholder='Title' className='form-control mb-3' value={editProject.title} onChange={(e) => setEditProject({ ...editProject, title: e.target.value })} />
                <input type="text" placeholder='Language' className='form-control mb-3' value={editProject.language} onChange={(e) => setEditProject({ ...editProject, language: e.target.value })} />
                <input type="text" placeholder='Github' className='form-control mb-3' value={editProject.github} onChange={(e) => setEditProject({ ...editProject, github: e.target.value })} />
                <input type="text" placeholder='Website' className='form-control mb-3' value={editProject.website} onChange={(e) => setEditProject({ ...editProject, website: e.target.value })} />
                <textarea placeholder='Overview' className='form-control' rows={5} value={editProject.overview} onChange={(e) => setEditProject({ ...editProject, overview: e.target.value })}></textarea>
              </form>
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="warning" onClick={handleClear}>
            Cancel
          </Button>
          <Button variant="success" onClick={handleEdit}>
            Update
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  )
}

export default EditProject