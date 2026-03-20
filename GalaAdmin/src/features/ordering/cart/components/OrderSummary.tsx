import React, { useEffect, useState } from 'react';
import { Card, Button, Form, InputGroup } from 'react-bootstrap';

interface OrderSummaryProps {
    subtotal: number;
    discount: number;
    discountTotal: number; // e.g., 0.16 for 16%
    total: number
    onApplyCoupon: (discount: number) => void;
}

const OrderSummary: React.FC<OrderSummaryProps> = ({ subtotal, discount, discountTotal, total, onApplyCoupon }) => {
    
    const [discountValue, setDiscountValue] = useState<number>(discount)

    const handleDiscount = (e: React.FormEvent) => {
        e.preventDefault();
        if (discountValue >= 0) {
            onApplyCoupon(discountValue);
        }
    };

    useEffect(() =>{},[discount])

    return (
        <div>
            <Card>
                <Card.Body>
                    <h5 className="mb-3">Resumen del Pedido</h5>
                    <ul className="list-unstyled fs-sm gap-3 mb-0">
                        <li className="d-flex justify-content-between">Subtotal (8 items):<span className="text-dark-emphasis fw-medium ms-1">${subtotal.toFixed(2)}</span></li>
                        <li className="d-flex justify-content-between">Descuentos ({discount}%)<span className="text-danger fw-medium ms-1">-${discountTotal.toFixed(2)}</span></li>
                    </ul>
                    <div className="border-top mt-4 border-bottom">
                        <div className="d-flex justify-content-between mb-3 mt-3">
                            <span className="fs-sm">Total estimado</span>
                            <span className="h5 mb-0">${total.toFixed(2)}</span>
                        </div>
                    </div>
                    <Form className="mt-4" onSubmit={handleDiscount}>
                        <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                            <Form.Label>Código de Descuento</Form.Label>
                            <InputGroup>
                                <Form.Control
                                    type="number"
                                    placeholder="Descuento"
                                    aria-label="Descuento"
                                    aria-describedby="basic-addon2"
                                    value={discountValue}
                                    onChange={(e) => setDiscountValue(parseInt(e.target.value))}
                                />
                                <Button variant="primary" type="submit" className="d-flex align-items-center">
                                    Aplicar
                                </Button>
                            </InputGroup>
                        </Form.Group>
                    </Form>
                </Card.Body>
            </Card>
            <div className='mt-4'>
                <Button variant="primary" size="lg" className="w-100 mb-2">
                    Proceder al Pago
                </Button>
                <Button variant="outline-primary" className="w-100">
                    Seguir Comprando
                </Button>
            </div>
        </div>
    );
};

export default OrderSummary;