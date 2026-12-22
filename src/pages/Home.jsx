import { useEffect } from "react"
import RestCard from "../components/RestCard"
import Col from "react-bootstrap/esm/Col"
import Row from "react-bootstrap/esm/Row"
import { useDispatch, useSelector } from "react-redux"
import { fetchRestaurant } from "../redux/restaurantSlice"


function Home() {

    const dispatch = useDispatch()

    useEffect(() => {
        dispatch(fetchRestaurant())
    }, [])

    // useSelctor() hook is used to access values from store
    const allRestuarant = useSelector((state) => state.restaurantStore.allRestaurant.restaurants); console.log("Restaurant Data: ", allRestuarant);



 
    return (
        <>
            <Row>
                {
                    allRestuarant?.length > 0 ?
                        allRestuarant.map(item => (
                            <Col sm={6} md={4} lg={3} className='px-5 py-3'>
                                <RestCard restData={item} />
                            </Col>
                        )) :
                        <p>No item found</p>
                }

            </Row>

        </>
    )
}

export default Home