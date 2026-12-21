
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Link } from 'react-router-dom';


function RestCard() {


    return (
        <>
            <Link to="/restaurant_view" style={{ textDecoration: 'none' }} >
                <Card style={{ width: '18rem' }}>
                    <Card.Img variant="top"
                        src="holder.js/100px180" />
                    <Card.Body>
                        <Card.Title className='text-center text-warning' >Card Title</Card.Title>
                        <Card.Text className='text-center' >
                            Neighbourhood <span className='text-warning' > Manhattan  </span>
                        </Card.Text>

                    </Card.Body>
                </Card>
            </Link>

        </>
    )
}

export default RestCard