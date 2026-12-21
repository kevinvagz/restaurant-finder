import RestCard from "../components/RestCard"
import Col from "react-bootstrap/esm/Col"
import Row from "react-bootstrap/esm/Row"


function Home() {



    return (
        <>
            <Row>
                <Col sm={6} lg={3} md={4} className="px-5 py-3">
                    <RestCard />
                </Col>
            </Row>





        </>
    )
}

export default Home