import logo from '../Assets/cropped-Logo-Alone.png'
import { Container, Navbar, Nav } from 'react-bootstrap';
import LoginButton from './loginButton';

const Navigation = ( {loadPage} ) => {
    return (
        <Navbar expand="lg" bg="primary" data-bs-theme="dark" className="py-2">
            <Container>
                <Navbar.Brand href="/">
                    <img
                        src={logo}
                        width={32}
                        height={32}
                        className="d-inline-block align-text-bottom"
                        alt="Logo"
                    />{" "}
                    Bridge
                </Navbar.Brand>
                <Navbar.Toggle aria-controls='navbarColor01' />
                <Navbar.Collapse id="navbarColor01">
                    <Nav className="me-auto">
                        <Nav.Link
                            id="newCaseLink"
                            href="#"
                            active
                            onClick={(e) => {
                                e.preventDefault();
                                loadPage('newCase')
                            }}
                        >
                            New Case
                        </Nav.Link>
                        <Nav.Link
                            id="openerAssignmentsLink"
                            href="#"
                            onClick={(e) => {
                                e.preventDefault();
                                loadPage('openerAssignments')
                            }}
                        >
                            Opener Assignments
                        </Nav.Link>
                        <Nav.Link
                            id="actionsAttorneysLink"
                            href="#"
                            onClick={(e) => {
                                e.preventDefault();
                                loadPage('actionsAttorneys')
                            }}
                        >
                            Actions/Attorneys
                        </Nav.Link>
                        <Nav.Link
                            id="utilitiesLink"
                            href="#"
                            onClick={(e) => {
                                e.preventDefault();
                                loadPage('utilities')
                            }}
                        >
                            Utilities
                        </Nav.Link>
                    </Nav>
                    <Nav className="ms-auto">
                        <LoginButton />
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}

export default Navigation;
