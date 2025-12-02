import product from "../Product";
import Card from 'react-bootstrap/Card';
const Image=()=>{
    return (
    <Card.Img variant="top" src={product.Image} />
)
}

export default Image