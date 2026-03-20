import toast, { type ToastOptions } from 'react-hot-toast';

// Define una interfaz para los métodos que expondrá el hook
interface ToastMethods {
    /** Muestra un toast de éxito. */
    successToast: (message: string, options?: ToastOptions) => string;
    /** Muestra un toast de error. */
    errorToast: (message: string, options?: ToastOptions) => string;
    /** Muestra un toast genérico. */
    messageToast: (message: string, options?: ToastOptions) => string;
    /** Muestra un toast de carga (loading) que se debe cerrar manualmente. */
    loadingToast: (message: string, options?: ToastOptions) => string;
    /** Cierra un toast específico por su ID. */
    dismissToast: (toastId: string) => void;
    /** Cierra todos los toasts. */
    dismissAllToast: () => void;
    /** Actualiza un toast de carga existente a éxito o error. */
    updateToast: (toastId: string, type: 'success' | 'error' | 'message', message: string, options?: ToastOptions) => void;
}

/**
 * Hook personalizado para simplificar el manejo de notificaciones con react-hot-toast.
 * @returns {ToastMethods} Métodos para mostrar y manipular toasts.
 */
export const useToast = (): ToastMethods => {

    // Función para mostrar un mensaje de carga que puede ser actualizado.
    const showLoadingToast = (message: string, options?: ToastOptions) => {
        return toast.loading(message, options);
    };

    // Función para actualizar un toast (típicamente de loading a success/error)
    const updateToast = (
        toastId: string,
        type: 'success' | 'error' | 'message',
        message: string,
        options?: ToastOptions
    ) => {
        toast.remove(toastId); // Remueve el toast anterior para asegurar una transición limpia (opcional)

        const finalOptions: ToastOptions = {
            ...options,
            id: toastId, // Reutiliza el ID del toast original
        };

        if (type === 'success') {
            toast.success(message, finalOptions);
        } else if (type === 'error') {
            toast.error(message, finalOptions);
        } else {
            toast(message, finalOptions);
        }
    };

    return {
        successToast: (message, options) => toast.success(message, options),
        errorToast: (message, options) => toast.error(message, options),
        messageToast: (message, options) => toast(message, options),
        loadingToast: showLoadingToast,
        dismissToast: toast.dismiss,
        dismissAllToast: toast.remove,
        updateToast: updateToast,
    };
};