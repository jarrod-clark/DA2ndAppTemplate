import logo from '../Assets/cropped-Logo-Alone.png'

const Navbar = () => {
    return (
        <nav className="navbar navbar-expand-lg py-2 navbar-dark bg-primary">
            <div className="container-fluid">
                <a className="navbar-brand">
                    <img
                        src={logo}
                        width={32}
                        height={32}
                        className="d-inline-block align-text-bottom"
                    />{" "}
                    Bridge
                </a>
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarColor01"
                    aria-controls="navbarColor01"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon" />
                </button>
                <div className="collapse navbar-collapse" id="navbarColor01">
                    <ul className="navbar-nav me-auto">
                        <li className="nav-item">
                            <a
                                id="new_case_link"
                                className="nav-link active"
                                //href=""
                                // onClick="loadPage('new_case'); return false"
                            >
                                New Case
                            </a>
                        </li>
                        <li className="nav-item">
                            <a
                                id="opener_assignments_link"
                                className="nav-link"
                                //href=""
                                // onClick="loadPage('opener_assignments'); return false"
                            >
                                Opener Assignments
                            </a>
                        </li>
                        <li className="nav-item">
                            <a
                                id="actions_attorneys_link"
                                className="nav-link"
                                //href=""
                                // onClick="loadPage('actions_attorneys'); return false"
                            >
                                Actions/Attorneys
                            </a>
                        </li>
                        <li className="nav-item">
                            <a
                                id="utilities_link"
                                className="nav-link"
                                //href=""
                                // onClick="loadPage('utilities'); return false"
                            >
                                Utilities
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
