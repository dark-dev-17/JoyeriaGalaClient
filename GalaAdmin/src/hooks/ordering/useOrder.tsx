import { useCallback, useState } from "react";
import { useToast } from "../useNotifications/useToast";
import { useGalaAuth } from "../useGalaAuth/AuthGalaProvider";
import { AddLineToSalesOrderCommand, CreateSalesOrderCommand, DeleteLineFromOrderCommand, SalesOrderClient, SetDiscountToSaleOrderCommand } from "../../api/GalaJewerlyClient";


export interface CreateOrder {
    idCustomer: string;
    date: moment.Moment;
    zone: string;
}

export const useOrder = () => {
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<unknown | null | any>(null);
    const { errorToast } = useToast();
    const auth = useGalaAuth(); // Obtiene el contexto de autenticación

    const create = useCallback(
        async (order: CreateOrder) => {
            setIsLoading(true);
            setError(null);

            const client = new SalesOrderClient(undefined, auth?.axiosIntance())

            try {
                // 3. Ejecuta la llamada a la API
                const command = { idCustomer: order.idCustomer, date: order.date, zone: order.zone } as CreateSalesOrderCommand
                const result = await client.create(command);

                // Retorna el resultado si es necesario
                return result;
            } catch (err) {
                // 5. Lógica de error: Actualiza el estado de error
                setError(err);
                // errorToast("Error durante el inicio de sesión:", err);
                errorToast('❌ Error al crear el nuevo carrito');
                // console.error(err)
                throw err; // Vuelve a lanzar el error para que el componente pueda manejarlo
            } finally {
                // 6. Finaliza el estado de carga
                setIsLoading(false);
            }
        }
        , [auth])

    const addLine = useCallback(async (itemSerieId: string, orderId: string, quantity: number) => {
            setIsLoading(true);
            setError(null);

            const client = new SalesOrderClient(undefined, auth?.axiosIntance())

            try {

                const command = {
                    salesOrderId: orderId,
                    serieId: itemSerieId,
                    quantity: quantity,
                } as AddLineToSalesOrderCommand

                const result = await client.addLineToSalesOrder(orderId, command);
                return result;
            } catch (err) {
                setError(err);
                throw err; // Vuelve a lanzar el error para que el componente pueda manejarlo
            } finally {
                setIsLoading(false);
            }
    }, [auth])

    const removeQuantityItem = useCallback(async(orderId: string, itemSerieId: string, quantity: number) =>{
        setIsLoading(true);
        setError(null);

        const client = new SalesOrderClient(undefined, auth?.axiosIntance())

        try {

            const command = {
                salesOrderId: orderId,
                itemSerieId: itemSerieId,
                quantity: quantity
            } as DeleteLineFromOrderCommand

            const result = await client.deleteLineFromOrder (orderId, command);
            return result;
        } catch (err) {
            setError(err);
            throw err; // Vuelve a lanzar el error para que el componente pueda manejarlo
        } finally {
            setIsLoading(false);
        }
    }, [auth])

    const getDetails = useCallback(async (idOrder: string) => {
            setIsLoading(true);
            setError(null);

            const client = new SalesOrderClient(undefined, auth?.axiosIntance())

            try {
                const result = await client.getSalesOrderById(idOrder);
                return result;
            } catch (err) {
                setError(err);
                errorToast('❌ Error al extraer la orden');
                throw err; // Vuelve a lanzar el error para que el componente pueda manejarlo
            } finally {
                setIsLoading(false);
            }
        }
    , [auth])
    
    const applyDiscount = useCallback(async (idOrder: string, discount : number) => {
        setIsLoading(true);
        setError(null);

        const client = new SalesOrderClient(undefined, auth?.axiosIntance())

        try {

            const command = {
                salesOrderId: idOrder,
                discountPercentaje: discount
            } as SetDiscountToSaleOrderCommand

            const result = await client.setDiscountToSaleOrder(idOrder, command);
            return result;
        } catch (err) {
            setError(err);
            throw err; // Vuelve a lanzar el error para que el componente pueda manejarlo
        } finally {
            setIsLoading(false);
        }
    }, [auth])

    return {
        create,
        getDetails,
        addLine,
        removeQuantityItem,
        applyDiscount,
        isLoading,
        error
    }

}