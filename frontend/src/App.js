import Navigation from "./Components/navbar";
import NewCase from "./Components/newCase";
import OpenerAssignments from "./Components/openerAssignments"
import ActionsAttorneys from "./Components/actionsAttorneys";
import Utilities from "./Components/utilities";
import { Container } from "react-bootstrap";
import { useState } from "react";

function App() {
  const [currentView, setCurrentView] = useState('newCase')

  const loadPage = (view) => {
    setCurrentView(view);
    console.log(`Loading view: ${view}`);
  }
  return (
    <div className="App">
      < Navigation loadPage={loadPage} />
      <Container className="mt-4">
        {currentView === 'newCase' && <NewCase />}
        {currentView === 'openerAssignments' && <OpenerAssignments />}
        {currentView === 'actionsAttorneys' && <ActionsAttorneys />}
        {currentView === 'utilities' && <Utilities />}
      </Container>
    </div>
  );
}

export default App;
