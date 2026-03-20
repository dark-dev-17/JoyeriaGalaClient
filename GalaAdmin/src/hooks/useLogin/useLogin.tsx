import { useCallback, useState } from "react";
import { useGalaAuth } from "../useGalaAuth/AuthGalaProvider";
import { Client, LoginRequest } from "../../api/GalaJewerlyClient";
import { useToast } from "../useNotifications/useToast";

// Define el tipo de las credenciales que acepta la función de login
export interface LoginCredentials {
    email: string;
    password: string;
}

/**
 * Hook personalizado para manejar la lógica de inicio de sesión.
 * @returns {object} { login, isLoading, error }
 */
export const useLogin = () => {
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<unknown | null>(null);
    const { errorToast, loadingToast, updateToast } = useToast();
    const auth = useGalaAuth(); // Obtiene el contexto de autenticación

    // Usamos useCallback para memoizar la función de login
    const login = useCallback(
        async ({ email, password }: LoginCredentials) => {
            setIsLoading(true);
            setError(null);

            let toastId: string = '';
            toastId = loadingToast('Validando credenciales..', );

            // 1. Inicializa el cliente API
            const client = new Client(); 

            // 2. Define el comando de la solicitud
            const command = {
                email: email,
                password: password,
                twoFactorCode: undefined, // Valores opcionales/vacíos por defecto
                twoFactorRecoveryCode: undefined,
            } as LoginRequest;

            try {
                // 3. Ejecuta la llamada a la API
                const result = await client.postApiIdentityLogin(command, undefined, undefined);
                
                // 4. Lógica de éxito: Establece el token de acceso
                if (auth?.setAccessToken) {
                    auth.setAccessToken(result);
                    updateToast(toastId, 'success', '✅ Inicio de sesión valido!');
                } else {
                    updateToast(toastId, 'error', '❌ Auth context not fully initialized or setAccessToken is missing.');
                }

                return result; // Retorna el resultado si es necesario
            } catch (err) {
                // 5. Lógica de error: Actualiza el estado de error
                setError(err);
                // errorToast("Error durante el inicio de sesión:", err);
                updateToast(toastId, 'error', '❌ Usuario o contraseñas incorrectas');
                // console.error(err)
                throw err; // Vuelve a lanzar el error para que el componente pueda manejarlo
            } finally {
                // 6. Finaliza el estado de carga
                setIsLoading(false);
            }
        },
        [auth], // Dependencia: el contexto de autenticación (si cambia, la función se actualiza)
    );

    return { 
        login, 
        isLoading, 
        error 
    };
};