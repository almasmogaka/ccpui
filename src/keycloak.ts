// import Keycloak from 'keycloak-js';
import Keycloak, { type KeycloakConfig } from 'keycloak-js';
// Configuration details for your Keycloak client
const keycloakConfig: KeycloakConfig = {
    url: 'https://authkeycloak.almaslimited.com/auth', // Replace this
    realm: 'm-auth-service-realm',             // Replace this
    clientId: 'm-auth-service-client'            // Replace this
};

// Create the Keycloak instance
const keycloak = new Keycloak(keycloakConfig);

export default keycloak;