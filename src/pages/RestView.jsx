import { Col, Row } from 'react-bootstrap'
import ListGroup from 'react-bootstrap/ListGroup';
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import Collapse from 'react-bootstrap/Collapse';


function RestView() {
    const [open, setOpen] = useState(false);

    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    return (
        <>
            <Row className='mt-5 mb-5'>
                <Col md={1} lg={1}>
                </Col>
                <Col md={3} lg={3}>
                    <img
                        height={'100%'}
                        width={'100%'}
                        src="''"
                    />
                </Col>
                <Col md={7} lg={7}>
                    <hr />
                    <h5 className='text-center' ><span className='text-warning'>RESTAURANT </span>DETAILS</h5>
                    <hr />
                    <ListGroup>
                        <ListGroup.Item>Cras justo odio</ListGroup.Item>
                        <ListGroup.Item>Neighbourhood</ListGroup.Item>
                        <ListGroup.Item>Address</ListGroup.Item>
                        <ListGroup.Item>Cuisine</ListGroup.Item>
                        <ListGroup.Item className='text-center p-3' >
                            <Button className='button button-warning' onClick={handleShow}  >OPERATING HOURS</Button>
                            <Modal show={show} onHide={handleClose}>
                                <Modal.Header closeButton>
                                    <Modal.Title>Operating Hours</Modal.Title>
                                </Modal.Header>
                                <Modal.Body>

                                    <ListGroup>
                                        <ListGroup.Item>SUNDAY</ListGroup.Item>
                                        <ListGroup.Item>MONDAY</ListGroup.Item>
                                        <ListGroup.Item>TUESDAY</ListGroup.Item>
                                        <ListGroup.Item>WEDNESDAY</ListGroup.Item>
                                        <ListGroup.Item>THURSDAY</ListGroup.Item>
                                        <ListGroup.Item>FRIDAY</ListGroup.Item>
                                        <ListGroup.Item>SATURDAY</ListGroup.Item>
                                    </ListGroup>

                                </Modal.Body>

                            </Modal>
                            <Button className='button button-warning ms-3' onClick={() => setOpen(!open)} >USER REVIEWS</Button>
                        </ListGroup.Item>
                    </ListGroup>
                </Col>
                <Col md={1} lg={1}>
                </Col>
            </Row>
            <Row>
                <Col md={4} lg={4}>
                </Col>
                <Col md={7} lg={7}>

                    <Collapse in={open}>
                        <div>
                            <hr />
                            <div className='mt-2' >
                                <hr />
                                <h6>Name & Date : </h6>
                                <p>Rating : 4</p>
                                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi corporis, qui quibusdam, ipsa tenetur fugit eius similique iste delectus fugiat sit, provident explicabo alias totam perspiciatis id laudantium assumenda! Ipsam.</p>
                            </div>
                        </div>

                    </Collapse>

                </Col>
            </Row>
        </>
    )
}

export default RestView
