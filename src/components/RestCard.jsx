
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Link } from 'react-router-dom';


function RestCard({ restData }) {


    return (
        <>
            <Link to="/restaurant_view" style={{ textDecoration: 'none' }} >
                <Card style={{ width: '18rem' }}>
                    <Card.Img variant="top"
                        height={'250px'}
                        className='p-3'
                        src={restData.photograph} />
                    <Card.Body>
                        <Card.Title className='text-center text-warning' >{restData.name}</Card.Title>
                        <Card.Text className='text-center' >
                            Neighbourhood <span className='text-warning' > {restData.neighborhood}  </span>
                        </Card.Text>

                    </Card.Body>
                </Card>
            </Link>

        </>
    )
}

export default RestCard