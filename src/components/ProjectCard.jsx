import React from 'react'
import Card from 'react-bootstrap/Card';
import proImg from '../assets/mediaPlayer.png'
import { useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import { Col, Row } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub } from '@fortawesome/free-brands-svg-icons';
import { faLink } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';
import { serverUrl } from '../services/serverUrl';


function ProjectCard({project}) {

  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  return (

    <>
      <Card style={{ width: '100%' }} className='shadow border-0 rounded-0'onClick={handleShow}>
        <Card.Img variant="top" src={`${serverUrl}/upload/${project?.projectImg}`} className='rounded-0'/>
        <Card.Body>
          <Card.Title  className='text-center'>{project?.title}</Card.Title>
          
        </Card.Body>
      </Card>

      <Modal show={show} onHide={handleClose} size='lg'>
        <Modal.Header closeButton>
          <Modal.Title>{project?.title}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Row>
            <Col md={6}>
            <img src={`${serverUrl}/upload/${project?.projectImg}`} alt="no img" width={'100%'} />
            </Col>
            <Col md={6}>
            <h4>Description:</h4>
            <p>{project?.overview}</p>
            <h4>Technologies</h4>
            <p>{project?.language}</p>
            </Col>

          </Row>
        </Modal.Body>
        <Modal.Footer>
          <Link to={project?.github} target='_blank'><FontAwesomeIcon icon={faGithub} style={{color: "rgb(54, 100, 180)",}} className='fa-2x'/></Link>
          <Link to={project?.website} target='_blank'><FontAwesomeIcon icon={faLink} style={{color: "rgb(54, 100, 180)",}} className='fa-2x ms-3'/></Link>
          
        </Modal.Footer>
      </Modal>
    </>
  )
}

export default ProjectCard