import { PublicClientApplication } from '@azure/msal-browser';
import configJson from "./authConfig.json"
console.log('test', configJson.REACT_APP_TEST_VAR)

console.log('Env vars:', {
  CLIENT_ID: configJson.REACT_APP_CLIENT_ID,
  AUTHORITY: configJson.REACT_APP_AUTHORITY,
  REDIRECT_URI: configJson.REACT_APP_REDIRECT_URI,
  API_SCOPE: configJson.REACT_APP_API_SCOPE
});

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