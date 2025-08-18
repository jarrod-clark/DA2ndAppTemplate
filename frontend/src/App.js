import NewCase from "./Components/newCase";
import Navbar from "./Components/navbar";
import { Container } from "react-bootstrap";

function App() {
  return (
    <div className="App">
      < Navbar />
      <Container>< NewCase /></Container>
    </div>
  );
}

export default App;
