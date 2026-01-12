// src/KeycloakContext.tsx
import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import keycloak from './keycloak';

// 1. Define the Context State Interface
interface KeycloakContextState {
    keycloak: Keycloak.KeycloakInstance | null;
    authenticated: boolean;
    loading: boolean;
    token: string | null;
    // You can add more properties like profile, roles, etc.
}

// 2. Initial Context Value
const initialContextState: KeycloakContextState = {
    keycloak: null,
    authenticated: false,
    loading: true,
    token: null,
};

// 3. Create the Context
const KeycloakContext = createContext<KeycloakContextState>(initialContextState);

// 4. Custom Hook to use the context
export const useKeycloak = () => useContext(KeycloakContext);

// 5. Provider Component
interface KeycloakProviderProps {
    children: ReactNode;
}

export const KeycloakProvider: React.FC<KeycloakProviderProps> = ({ children }) => {
    const [kcState, setKcState] = useState<KeycloakContextState>(initialContextState);

    useEffect(() => {
        // Initialize Keycloak
        keycloak.init({ 
            onLoad: 'check-sso',
            pkceMethod: 'S256',
            silentCheckSsoRedirectUri: window.location.origin + '/silent-check-sso.html'
        })
        .then((authenticated) => {
            setKcState({
                keycloak: keycloak,
                authenticated: authenticated,
                loading: false,
                token: keycloak.token || null,
            });
            
            // Set up a token refresh interval
            if (authenticated) {
                const interval = setInterval(() => {
                    keycloak.updateToken(30) // Check if the token expires in the next 30 seconds
                        .then((refreshed) => {
                            if (refreshed) {
                                console.log('Token successfully refreshed');
                                // Update state with the new token
                                setKcState(prevState => ({ ...prevState, token: keycloak.token || null }));
                            }
                        })
                        .catch(() => {
                            console.error('Failed to refresh token');
                            // Handle token failure
                        });
                }, 10000); // Check every 10 seconds

                return () => clearInterval(interval); // Cleanup on unmount
            }
        })
        .catch((error) => {
            console.error('Keycloak initialization failed:', error);
            setKcState(prevState => ({ ...prevState, loading: false }));
        });
    }, []);

    return (
        <KeycloakContext.Provider value={kcState}>
            {children}
        </KeycloakContext.Provider>
    );
};