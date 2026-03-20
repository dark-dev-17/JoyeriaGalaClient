import { useCallback, useState } from "react";
import { useToast } from "../useNotifications/useToast";
import { useGalaAuth } from "../useGalaAuth/AuthGalaProvider";
import { CustomerClient } from "../../api/GalaJewerlyClient";

/**
 * Hook personalizado para manejar la lógica de inicio de sesión.
 * @returns {object} { getInfo, isLoading, error }
 */
export const useCustomer = () => {
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<unknown | null>(null);
    const { errorToast } = useToast();
    const auth = useGalaAuth(); // Obtiene el contexto de autenticación

    // Usamos useCallback para memoizar la función de getInfo
    const getInfo = useCallback(
        async (customerId: string) => {
            setIsLoading(true);
            setError(null);

            const client = new CustomerClient(undefined, auth?.axiosIntance())

            try {
                // 3. Ejecuta la llamada a la API
                const result = await client.getById(customerId);

                // Retorna el resultado si es necesario
                return result; 
            } catch (err) {
                // 5. Lógica de error: Actualiza el estado de error
                setError(err);
                // errorToast("Error durante el inicio de sesión:", err);
                errorToast('❌ Error al obtener datos del cliente');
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
        getInfo,
        isLoading,
        error
    };
}