import { Col, Row } from 'react-bootstrap'
import ListGroup from 'react-bootstrap/ListGroup';
import { useEffect, useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import Collapse from 'react-bootstrap/Collapse';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchRestaurant } from '../redux/restaurantSlice';


function RestView() {
    const [open, setOpen] = useState(false);

    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    const dispatch = useDispatch();

    const { id } = useParams(); console.log("url", id)

    const allRestaurantData = useSelector(state => state.restaurantStore.allRestaurant.restaurants);               console.log("allRestaurantData", allRestaurantData)

                                                                                                                                            useEffect(() => {
                                                                                                                                                if (!allRestaurantData) {
                                                                                                                                                    dispatch(fetchRestaurant());
                                                                                                                                                }
                                                                                                                                            }, [allRestaurantData, dispatch]);

    const selectedRestuarant = allRestaurantData?.find(item => item.id == id);                                       console.log("selectedRestuarant", selectedRestuarant)


                                                                                                                                                if (!selectedRestuarant) {
                                                                                                                                                    return <p className="text-center mt-5">Loading...</p>;
    }

        return (
        <>
            <Row className='mt-5 mb-5 align-items-start'>
                <Col md={1} lg={1}>
                </Col>
                <Col md={3} lg={3}>
                    <img
                        height={'100%'}
                        width={'100%'}
                        src={selectedRestuarant?.photograph}
                    />
                </Col>

                <Col md={7} lg={7}>
                    <hr />
                    <h5 className='text-center' ><span className='text-warning'>{selectedRestuarant.name} </span> , {selectedRestuarant.neighborhood}</h5>
                    <hr />
                    <ListGroup>
                        <ListGroup.Item> <span className='text-warning'> Details : </span></ListGroup.Item>
                        <ListGroup.Item> Location :  {selectedRestuarant.neighborhood}</ListGroup.Item>
                        <ListGroup.Item>{selectedRestuarant.address}</ListGroup.Item>
                        <ListGroup.Item>Cuisine Type : {selectedRestuarant.cuisine_type}</ListGroup.Item>
                        <ListGroup.Item className='text-center p-3' >
                            <Button className='button button-warning' onClick={handleShow}  >OPERATING HOURS</Button>
                            <Modal show={show} onHide={handleClose}>
                                <Modal.Header closeButton>
                                    <Modal.Title>Operating Hours</Modal.Title>
                                </Modal.Header>
                                <Modal.Body>

                                    <ListGroup>
                                        <ListGroup.Item>SUNDAY : {selectedRestuarant?.operating_hours.Sunday}</ListGroup.Item>
                                        <ListGroup.Item>MONDAY : {selectedRestuarant?.operating_hours.Monday}</ListGroup.Item>
                                        <ListGroup.Item>TUESDAY : {selectedRestuarant?.operating_hours.Tuesday}</ListGroup.Item>
                                        <ListGroup.Item>WEDNESDAY : {selectedRestuarant?.operating_hours.Wednesday}</ListGroup.Item>
                                        <ListGroup.Item>THURSDAY : {selectedRestuarant?.operating_hours.Thursday}</ListGroup.Item>
                                        <ListGroup.Item>FRIDAY : {selectedRestuarant?.operating_hours.Friday}</ListGroup.Item>
                                        <ListGroup.Item>SATURDAY : {selectedRestuarant?.operating_hours.Saturday}</ListGroup.Item>
                                    </ListGroup>

                                </Modal.Body>

                            </Modal>
                            <Button className='button button-warning ms-3' onClick={() => setOpen(!open)} >USER REVIEWS</Button>

                            <Collapse in={open}>
                                <div className='text-start mt-3'>
                                    {
                                        selectedRestuarant?.reviews?.length > 0 ?

                                            selectedRestuarant.reviews.map((item, index) => (

                                                <div key={index} className='mt-1'>
                                                    <hr />
                                                    <h6>Name  :  {item.name} </h6>
                                                    <h6>Date  :  {item.date} </h6>
                                                    <p>Rating :  {item.rating}</p>
                                                    <p>Review :  {item.comments}</p>
                                                </div>

                                            ))

                                            :

                                            <p> No Reviews Found </p>

                                    }
                                </div>
                            </Collapse>
                        </ListGroup.Item>
                    </ListGroup>
                </Col>
                <Col md={1} lg={1}>
                </Col>
            </Row>
        </>
    )

}

export default RestView
