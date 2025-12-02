import product from "../Product";
import Card from 'react-bootstrap/Card';
import '../App.css'
const Name =()=>{
    return (
   <Card.Title>{product.name}</Card.Title>
    )
}

export default Name