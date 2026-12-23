import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from 'react-router-dom';
import { searchRestuarant } from '../redux/restaurantSlice';
import { useDispatch } from 'react-redux';

function Header() {

    const dispatch = useDispatch();

    return (
        <>
            <Navbar className="bg-body-tertiary bg-dark">
                <Container>

                    <Link to="/" style={{ textDecoration: 'none', width: '100%' }} >

                        <div className="d-flex align-items-center justify-content-between" >

                            <Navbar.Brand >
                                <img
                                    alt=""
                                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8ppzBkADDODBAnsCTFnJYnukZU-KFfWZbPqdP89Bp3Q&s=10"
                                    width="30"
                                    height="30"
                                    className="d-inline-block align-top me-3"
                                />{' '}
                                <span style={{ color: "white" }} > Food Circle </span>
                            </Navbar.Brand>

                            <input 
                            onChange={(e)=> dispatch(searchRestuarant(e.target.value))}
                            
                            type="text" placeholder='Search by Neighborhood...' className='form-control w-25' />

                        </div>

                    </Link>

                </Container>
            </Navbar>
        </>
    )
}

export default Header
