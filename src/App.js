import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import './App.css';
import product from './Product';
import Name from './Components/Name';
import Price from './Components/Price';
import Descprition from './Components/Description';
import Image from './Components/Image';
import Message from './Message'

function App() {
  var name="adel"
  return (
    <div className="App">
     <Card style={{ width: '18rem' }}>
      <Image/>
      <Card.Body>
        <Name/>
       <Descprition/>
       <Price/>
      </Card.Body>
    </Card>

    <Message/>

    {
      return name ==="": <h2>Hello There</h2>:<h2>Hello {name}</h2>
    }
    </div>
  );
}

export default App;
