import { useNavigate, useSearchParams } from "react-router-dom";
import { useGalaAuth } from "../../../hooks/useGalaAuth/AuthGalaProvider";
import type { NewCartFormState } from "./forms/NewCartForm";
import { useCallback, useEffect, useState } from "react";
import type { FormFieldValue } from "../../../config/types/FormFieldValue";
import { NewCartFormValidations } from "./forms/NewCartFormValidations";
import NewCartForm from "./forms/NewCartForm";
import { Alert, Card, Col, Container, Row } from "react-bootstrap";
import moment from "moment";
import { useCustomer } from "../../../hooks/customer/useCustomer";
import { useOrder, type CreateOrder } from "../../../hooks/ordering/useOrder";

const INITIAL_FORM_VALUES: Partial<NewCartFormState['values']> = {
    date: moment()?.format('YYYY-MM-DD'),
    customerId: "",
    customer: ""
};

const Step1NewCartPage = () => {
    const auth = useGalaAuth()
    const { getInfo } = useCustomer()
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();
    const {create } = useOrder()

    const [formState, setFormState] = useState<NewCartFormState>(() => ({
        values: INITIAL_FORM_VALUES,
        errors: {},
    }));

    const formValues = formState.values;
    const formErrors = formState.errors;

    const setFormValues = useCallback(
        (newFormValues: Partial<NewCartFormState['values']>) => {
            setFormState((previousState) => ({
                ...previousState,
                values: newFormValues,
            }));
        },
        [],
    );

    const setFormErrors = useCallback(
        (newFormErrors: Partial<NewCartFormState['errors']>) => {
            setFormState((previousState) => ({
                ...previousState,
                errors: newFormErrors,
            }));
        },
        [],
    );

    const handleFormFieldChange = useCallback(
        (name: keyof NewCartFormState['values'], value: FormFieldValue) => {
            const validateField = async (values: Partial<NewCartFormState['values']>) => {
                const { issues } = NewCartFormValidations(values);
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
        const { issues } = NewCartFormValidations(formValues);
        if (issues && issues.length > 0) {
            setFormErrors(
                Object.fromEntries(issues.map((issue) => [issue.path?.[0], issue.message])),
            );
            return;
        }
        setFormErrors({});


        const orderDetails = {
            idCustomer: searchParams.get('customer'),
            date: moment(formValues.date),
            zone: "web"
        } as CreateOrder
        const result = await create(orderDetails)

        navigate(`../ViewCart/${result}`)

    }, [formValues, navigate, setFormErrors]);

    const loadCustInfo = async () => {
        // Leer un parámetro (ej. ?category=electronics)
        const customerId = searchParams.get('customer');
        // console.log(customerId)
        handleFormFieldChange("customerId", customerId)

        if (formValues.customerId != undefined || formValues.customerId != null) {
            const customer = await getInfo(customerId ?? "")
            handleFormFieldChange("customer", customer.name ?? "")
        }
    }

    useEffect(() => {
        loadCustInfo()
    }, [])

    return (
        // El Container se usa para centrar el contenido en la vista
        <Container fluid className="vh-100 d-flex justify-content-center align-items-center p-3">
            <Row className="justify-content-center w-100">
                {/* La columna limita el ancho del formulario en desktop, pero usa el 100% en móvil */}
                <Col xs={12} md={8} lg={6} xl={5}>

                    {/* Encabezado */}
                    <div className="text-center mb-4">
                        <h1 className="fs-3 fw-bold">Crear Nuevo Carrito de Compra</h1>
                        <p className="text-muted">
                            Complete el formulario para crear un nuevo carrito de compras.
                        </p>
                    </div>

                    {/* Tarjeta del Formulario */}
                    <Card className="p-4 p-md-5">
                        <Card.Body>
                            {formValues.customerId === undefined || formValues.customerId === null ? <Alert variant="danger" >
                                <Alert.Heading>¡Vaya! ¡Tienes un error!!</Alert.Heading>
                                <p>
                                    No se encontro ningun cliente seleccionado previamente, por favor selecciona primero un cliente para continuar
                                </p>
                            </Alert> : <NewCartForm
                                formState={formState}
                                onFieldChange={handleFormFieldChange}
                                onSubmit={handleFormSubmit}
                                // onReset={handleFormReset}
                                submitButtonLabel="Ingresar"
                            />}

                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>

    )
};

export default Step1NewCartPage;