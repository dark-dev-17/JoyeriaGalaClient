import type { FormFieldValue } from "../config/types/FormFieldValue";

// Define una interfaz base para el estado de cualquier formulario
interface FormStateBase<V extends Record<string, any>> {
    values: V;
    // Puedes agregar aquí otras propiedades comunes como 'isSubmitting', 'errors', etc.
}

// Interfaz genérica y reutilizable para las Props del componente de formulario
export interface FormProps<T extends FormStateBase<any>> {
    /** * El estado completo del formulario (ej. LoginFormState).
     * T es genérico y contiene la estructura { values: V }  */
    formState: T;

    /** * Función que se dispara cuando cambia el valor de un campo.
     * El nombre del campo (name) debe ser una clave válida de T['values'].  */
    onFieldChange: (
        name: keyof T['values'],
        value: FormFieldValue, // Usamos 'any' o un tipo genérico para el valor del campo
    ) => void;

    /** * Función que se ejecuta al enviar el formulario (ej. al hacer clic en el botón de submit).  */
    onSubmit: (formValues: T['values']) => Promise<void>;

    /** * Función opcional que se ejecuta para limpiar o reiniciar el formulario.  */
    onReset?: (formValues: T['values']) => void;

    /** * Etiqueta para el botón de envío (ej. "Iniciar Sesión").  */
    submitButtonLabel: string;

    /** * Ruta opcional para un botón de regreso.  */
    backButtonPath?: string;
}
