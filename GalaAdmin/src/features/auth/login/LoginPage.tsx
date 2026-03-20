import { useCallback, useState } from "react";
import { useGalaAuth } from "../../../hooks/useGalaAuth/AuthGalaProvider";
import LoginForm, { type LoginFormState } from "./form/LoginForm";
import type { FormFieldValue } from "../../../config/types/FormFieldValue";
import { LoginFormValidations } from "./form/LoginFormValidations";
import { useNavigate } from "react-router-dom";
import { useLogin, type LoginCredentials } from "../../../hooks/useLogin/useLogin";

const INITIAL_FORM_VALUES: Partial<LoginFormState['values']> = {
    email: "admin@gala.com",
    password: "C0nnect+1",
};

const LoginPage = () => {

    const auth = useGalaAuth()
    const {login, isLoading, error} = useLogin()
    // const { success, error, loading, update } = useToast();
    const navigate = useNavigate();

    const [formState, setFormState] = useState<LoginFormState>(() => ({
        values: INITIAL_FORM_VALUES,
        errors: {},
    }));

    const formValues = formState.values;
    const formErrors = formState.errors;

    const setFormValues = useCallback(
        (newFormValues: Partial<LoginFormState['values']>) => {
            setFormState((previousState) => ({
                ...previousState,
                values: newFormValues,
            }));
        },
        [],
    );

    const setFormErrors = useCallback(
        (newFormErrors: Partial<LoginFormState['errors']>) => {
            setFormState((previousState) => ({
                ...previousState,
                errors: newFormErrors,
            }));
        },
        [],
    );

    const handleFormFieldChange = useCallback(
        (name: keyof LoginFormState['values'], value: FormFieldValue) => {
            const validateField = async (values: Partial<LoginFormState['values']>) => {
                const { issues } = LoginFormValidations(values);
                setFormErrors({
                    ...formErrors,
                    [name]: issues?.find((issue) => issue.path?.[0] === name)?.message,
                });
            };

            const newFormValues = { ...formValues, [name]: value };

            setFormValues(newFormValues);
            validateField(newFormValues);
        },
        [formValues, formErrors, setFormErrors, setFormValues],
    );
    // const [isProcessing, setIsProcessing] = useState(false);
    const handleFormSubmit = useCallback(async () => {
        const { issues } = LoginFormValidations(formValues);
        if (issues && issues.length > 0) {
            setFormErrors(
                Object.fromEntries(issues.map((issue) => [issue.path?.[0], issue.message])),
            );
            return;
        }
        setFormErrors({});
        console.log(formValues.email)
        try {
            await login({email: formValues.email, password: formValues.password} as LoginCredentials)
            navigate("/")
        } catch (err) {
            // El error ya fue capturado y seteado en el hook, 
            // pero aquí puedes agregar lógica extra si es necesario (ej. mostrar un toast)
            console.log(err);
        }

    }, [formValues, navigate, setFormErrors]);

    return (
        <div className="min-vh-100 d-flex justify-content-center align-items-center" style={{ backgroundColor: '#f5f7f8' }}>
            <div className="card shadow-sm" style={{ width: 460, borderRadius: 12 }}>
                <div className="card-body py-5 px-5">
                    <h2 className="card-title text-center mb-4" style={{ fontWeight: 700 }}>Iniciar Sesión</h2>
                    <LoginForm
                        formState={formState}
                        onFieldChange={handleFormFieldChange}
                        onSubmit={handleFormSubmit}
                        // onReset={handleFormReset}
                        submitButtonLabel="Ingresar"
                    />
                </div>
            </div>
        </div>
    );

}

export default LoginPage;