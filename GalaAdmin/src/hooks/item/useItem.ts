import { useCallback, useState } from "react";
import { useToast } from "../useNotifications/useToast";
import { useGalaAuth } from "../useGalaAuth/AuthGalaProvider";
import { GetSeriesBySerieCodeQuery, ItemSerieClient } from "../../api/GalaJewerlyClient";

export const useItem = () => {
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<unknown | null | any>(null);
    const { errorToast } = useToast();
    const auth = useGalaAuth(); // Obtiene el contexto de autenticación

    const getSeriesBySerieCode = useCallback(async (serieCode: string) =>{
        setIsLoading(true);
        setError(null);

        const client = new ItemSerieClient(undefined, auth?.axiosIntance())

        try {
            const command = {
                serieCode: serieCode
            } as GetSeriesBySerieCodeQuery
            const result = await client.getSeriesBySerieCode(command);
            return result;
        } catch (err) {
            setError(err);
            throw err; // Vuelve a lanzar el error para que el componente pueda manejarlo
        } finally {
            setIsLoading(false);
        }
    }, [auth])

    return{
        getSeriesBySerieCode,
        isLoading,
        error
    }
}