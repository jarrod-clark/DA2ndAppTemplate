import { PublicClientApplication } from '@azure/msal-browser';
import configJson from "./authConfig.json"

export const msalConfig = {
    auth: {
        clientId: configJson.REACT_APP_CLIENT_ID,
        authority: configJson.REACT_APP_AUTHORITY,
        redirectUri: configJson.REACT_APP_REDIRECT_URI
    },
    cache: {
        cacheLocation: 'sessionStorage',
        storeAuthStateInCookie: false,
    },
};

export const loginRequest = {
    scopes: [
        'User.Read',
        ...(configJson.REACT_APP_API_SCOPE ? [configJson.REACT_APP_API_SCOPE] : [])
    ],
};

console.log('Login Request:', loginRequest);

export const msalInstance = new PublicClientApplication(msalConfig);
console.log('MSAL Instance:', msalInstance);