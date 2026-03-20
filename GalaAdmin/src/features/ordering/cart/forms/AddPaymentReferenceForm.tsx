import { Form, Row, Col, Button } from "react-bootstrap";
import type { FormProps } from "../../../../callback/setFormValues";

export interface AddPaymentReferenceForm {
    email: string;
    password: string;
}

export interface AddPaymentReferenceFormState {
    values: Partial<Omit<AddPaymentReferenceForm, 'id'>>;
    errors: Partial<Record<keyof AddPaymentReferenceFormState['values'], string>>;
}

// --- Campo de Formulario Genérico ---
interface FormFieldProps {
    label: string;
    children: React.ReactNode;
    md?: number;
}

export const FormField: React.FC<FormFieldProps> = ({ label, children, md = 12 }) => (
    <Form.Group as={Col} md={md} className="mb-3 text-start">
        <Form.Label className="fw-semibold small">{label}</Form.Label>
        {children}
    </Form.Group>
);

// --- Toggles de Método de Pago ---
interface MethodSelectorProps {
    activeMethod: 'transfer' | 'cash';
    onChange: (method: 'transfer' | 'cash') => void;
}

export const PaymentMethodSelector: React.FC<MethodSelectorProps> = ({ activeMethod, onChange }) => (
    <div className="d-flex p-1 rounded-3 mb-4 shadow-sm">
        <Button
            variant={activeMethod === 'transfer' ? 'dark' : 'light'}
            className={`flex-fill border-0 shadow-sm ${activeMethod === 'transfer' ? 'fw-bold' : 'text-muted'}`}
            onClick={() => onChange('transfer')}
        >
            Transferencia Bancaria
        </Button>
        <Button
            variant={activeMethod === 'cash' ? 'dark' : 'light'}
            className={`flex-fill border-0 ${activeMethod === 'cash' ? 'fw-bold shadow-sm' : 'text-muted'}`}
            onClick={() => onChange('cash')}
        >
            Pago en Efectivo
        </Button>
    </div>
);

const AddPaymentReferenceForm = () => {
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // if (code.trim()) {
        //     getItemSerieInfo();
        // }
    };
    return (

        <Form>
            <PaymentMethodSelector activeMethod="cash" onChange={(e) => alert(e)}></PaymentMethodSelector>
            <Row>
                <FormField label="Cuenta de destino">
                    <Form.Select className="py-2">
                        <option>Selecciona el banco</option>
                        <option value="1">Banco Central</option>
                        <option value="2">Banco Digital</option>
                    </Form.Select>
                </FormField>

                <FormField label="Número de referencia" md={6}>
                    <Form.Control type="text" placeholder="Ingresa el número de tu comprobante" className="py-2" />
                </FormField>

                <FormField label="Monto pagado" md={6}>
                    <div className="input-group">
                        <span className="input-group-text bg-white border-end-0 text-muted">$</span>
                        <Form.Control type="number" placeholder="0.00" className="border-start-0 py-2" />
                    </div>
                </FormField>

                <FormField label="Fecha de pago">
                    <Form.Control type="date" className="py-2" />
                </FormField>
            </Row>
        </Form>
    )
}

export default AddPaymentReferenceForm;