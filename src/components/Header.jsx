import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';

function Header() {
    return (
        <>
            <Navbar className="bg-body-tertiary bg-dark">
                <Container>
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
                </Container>
            </Navbar>
        </>
    )
}

export default Header
