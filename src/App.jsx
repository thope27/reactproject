import { Card, Container } from 'react-bootstrap'


import Name from "./Component/Name.jsx";
import Price from "./Component/Price.jsx"
import Description from "./Component/Description.jsx";
import Image from "./Component/Description.jsx"
import Mages from './Component/Mages.jsx';
import Buy from "./Component/Buy.jsx"

// 👉 Change your name here
const firstName = "Thope";

function App() {
  return (
    <Container className="d-flex flex-column align-items-center mt-5">
      
      <Card style={{ width: "30rem", height: "25rem"}} className="shadow-lg p-3 rounded-5">
        <Mages/>
        <Name/>
        <p className="d-flex">
         <Description/>
         <Price/>
        </p>
        <Card.Body className="text-center">
        </Card.Body>
        <p className='text-center'><Buy/></p>
      </Card>

      {/* Greeting */}
      <div className="mt-4 text-center">
        <h3>
          Hello, {firstName ? firstName : "there!"}
        </h3>

        {/* Conditional Image */}
        {firstName && (
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRv2-E-x-to31-sn0yzGxMSsII8eLsM8MeDkQ&s"
            alt="profile"
            className="mt-2 rounded-1"
          />
        )}
      </div>

    </Container>
  );
}

export default App;