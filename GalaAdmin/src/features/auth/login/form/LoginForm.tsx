import { useNavigate } from "react-router-dom";
import { useCallback, useState } from "react";
import { Button, Form, FormGroup } from "react-bootstrap";
import type { FormProps } from "../../../../callback/setFormValues";

export interface LoginDataForm {
    email: string;
    password: string;
}

export interface LoginFormState {
    values: Partial<Omit<LoginDataForm, 'id'>>;
    errors: Partial<Record<keyof LoginFormState['values'], string>>;
}

// export interface LoginFormProps {
//     formState: LoginFormState;
//     onFieldChange: (
//         name: keyof LoginFormState['values'],
//         value: FormFieldValue,
//     ) => void;
//     onSubmit: (formValues: Partial<LoginFormState['values']>) => Promise<void>;
//     onReset?: (formValues: Partial<LoginFormState['values']>) => void;
//     submitButtonLabel: string;
//     backButtonPath?: string;
// }

const LoginForm = (props: FormProps<LoginFormState>) => {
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
                event.target.name as keyof LoginFormState['values'],
                event.target.value,
            );
        },
        [onFieldChange],
    );

    // const handleNumberFieldChange = useCallback(
    //     (event: React.ChangeEvent<HTMLInputElement>) => {
    //         onFieldChange(
    //             event.target.name as keyof LoginFormState['values'],
    //             Number(event.target.value),
    //         );
    //     },
    //     [onFieldChange],
    // );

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

            <Form.Group controlId="validationFormik01" className="mb-3">
                <Form.Label>Usuario</Form.Label>
                <Form.Control
                    type="email"
                    name="email"
                    value={formValues.email ?? ''}
                    onChange={handleTextFieldChange}
                    isInvalid={formErrors.email ? true : false}
                    // isValid={formErrors.email ? false : true}
                    required
                />
                <Form.Control.Feedback type="invalid">{formErrors.email ?? ''}</Form.Control.Feedback>
            </Form.Group>
            <Form.Group controlId="validationFormik02" className="mb-3">
                <Form.Label>Contraseña</Form.Label>
                <Form.Control
                    type="password"
                    name="password"
                    value={formValues.password ?? ''}
                    onChange={handleTextFieldChange}
                    isInvalid={formErrors.password ? true : false}
                    required
                />
                <Form.Control.Feedback type="invalid">{formErrors.password ?? ''}</Form.Control.Feedback>
            </Form.Group>
            <div className="d-grid mb-1">
                <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    style={{ borderRadius: 10, padding: '12px 20px', fontWeight: 600 }}
                >
                    {isSubmitting ? "validando..." : submitButtonLabel}
                </Button>
            </div>
        </Form>
    )

}

export default LoginForm;