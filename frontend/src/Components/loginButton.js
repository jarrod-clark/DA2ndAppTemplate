import { useMsal, useIsAuthenticated } from '@azure/msal-react';
import { loginRequest } from '../authConfig';

const LoginButton = () => {
    const { instance } = useMsal();
    const isAuthenticated = useIsAuthenticated();

    const handleLogin = () => {
        instance.loginRedirect(loginRequest).catch(e => console.error(e));
    };

    const handleLogout =() => {
        instance.logoutRedirect();
    }

    if (isAuthenticated) {
        return <button className="btn btn-outline-light" onClick={handleLogout}>Logout</button>
    }
    return <button className="btn btn-outline-light" onClick={handleLogin}>Login</button>
}

export default LoginButton; 