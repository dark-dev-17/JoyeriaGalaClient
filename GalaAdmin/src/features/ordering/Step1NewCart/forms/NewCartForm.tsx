import { useCallback, useState } from "react";
import type { FormProps } from "../../../../callback/setFormValues";
import { useNavigate } from "react-router-dom";
import { Button, Form } from "react-bootstrap";

export interface NewCartDataForm {
    customerId: string;
    date: string;
    customer: string
}

export interface NewCartFormState {
    values: Partial<Omit<NewCartDataForm, 'id'>>;
    errors: Partial<Record<keyof NewCartFormState['values'], string>>;
}

const NewCartForm = (props: FormProps<NewCartFormState>) => {
    const {
        formState,
        onFieldChange,
        onSubmit,
        onReset,
        submitButtonLabel,
        backButtonPath,
    } = props;

    const formValues = formState.values;
    const formErrors = formState.errors;
    const [validated, setValidated] = useState(false);
    const navigate = useNavigate();

    const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

    const handleSubmit = useCallback(
        async (event: React.FormEvent<HTMLFormElement>) => {
            event.preventDefault();

            setIsSubmitting(true);
            try {
                await onSubmit(formValues);
            } finally {
                setIsSubmitting(false);
            }

            setValidated(true);
        },
        [formValues, onSubmit],
    );

    const handleTextFieldChange = useCallback(
        (event: React.ChangeEvent<HTMLInputElement>) => {
            onFieldChange(
                event.target.name as keyof NewCartFormState['values'],
                event.target.value,
            );
        },
        [onFieldChange],
    );

    const handleReset = useCallback(() => {
        if (onReset) {
            onReset(formValues);
        }
    }, [formValues, onReset]);

    const handleBack = useCallback(() => {
        navigate(backButtonPath ?? '/');
    }, [navigate, backButtonPath]);

    return (
        <Form onSubmit={handleSubmit}
            noValidate
            autoComplete="off"
            validated={validated}
            onReset={handleReset}>
            {/* Campo de Fecha del Carrito */}
            <Form.Group className="mb-4" controlId="formCartDate">
                <Form.Label className="fw-semibold">Fecha del Carrito</Form.Label>
                <div className="position-relative">
                    <Form.Control
                        type="date" // Usamos 'text' con placeholder y patrón para simular el campo
                        placeholder="mm/dd/yyyy"
                        name="date"
                        value={formValues.date}
                        onChange={handleTextFieldChange}
                        required
                        className="pe-5" // Reserva espacio para el icono del calendario
                    />
                    {/* Ícono de Calendario, posicionado a la derecha */}
                    <span className="position-absolute top-50 translate-middle-y end-0 me-3 text-muted">
                        {/* Puedes usar un componente de ícono aquí, como <Calendar /> de react-feather */}
                        📅
                    </span>
                </div>
            </Form.Group>
            {/* Campo de Cliente */}
            <Form.Group className="mb-4" controlId="formClientName">
                <Form.Label className="fw-semibold">Cliente</Form.Label>
                <Form.Control
                    type="text"
                    placeholder="Ingrese el nombre del cliente"
                    name="customer"
                    value={formValues.customer}
                    onChange={handleTextFieldChange}
                    disabled
                    required
                />
            </Form.Group>
            {/* Botones de Acción */}
            <div className="d-flex justify-content-end gap-3">
                <Button
                    variant="light"
                    onClick={handleBack}
                >
                    Cancelar
                </Button>
                <Button
                    variant="primary"
                    type="submit"
                    disabled={formValues.customer === "" ||  formValues.customer === undefined}
                // Aquí se podría añadir disabled={isLoading}
                >
                    Crear Carrito
                </Button>
            </div>
        </Form>
    )

}

export default NewCartForm;