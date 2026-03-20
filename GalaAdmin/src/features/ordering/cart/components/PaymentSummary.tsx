import React from 'react';
import { Card, Alert, Badge, Button } from 'react-bootstrap';
import { Trash } from 'react-bootstrap-icons';
interface PaymentReference {
    id: string;
    type: 'Transferencia' | 'Efectivo';
    bank: string;
    referenceNumber: string;
    amount: number;
    date: string;
}

interface Props {
    references: PaymentReference[];
    onDelete: (id: string) => void;
}

export const PaymentSummary: React.FC<Props> = ({ references, onDelete }) => {
    const total = references.reduce((acc, curr) => acc + curr.amount, 0);

    return (
        <Card className="">
            <Card.Header>
                <h5 className="mb-1 d-flex align-items-center">
                    Resumen de Referencias
                </h5>
                <p className="text-muted small mb-4">Listado de pagos cargados en esta sesión</p>
            </Card.Header>
            <Card.Body className=''>



                {references.map((ref) => (
                    <div key={ref.id} className="mb-3 pb-3 border-bottom position-relative">
                        <div className="d-flex justify-content-between align-items-start">
                            <div>
                                <Badge bg={ref.type === 'Transferencia' ? 'primary-subtle' : 'success-subtle'}
                                    className={ref.type === 'Transferencia' ? 'text-primary' : 'text-success'}>
                                    {ref.type}
                                </Badge>
                                <div className="small text-muted mt-1">{ref.bank}</div>
                            </div>
                            <div className="text-end">
                                <div className="fw-bold">${ref.amount.toLocaleString()}</div>
                                <Button
                                    variant="link"
                                    size="sm"
                                    className="p-0 text-muted mt-1"
                                    onClick={() => onDelete(ref.id)}
                                >
                                    <Trash />
                                </Button>
                            </div>
                        </div>
                    </div>
                ))}


            </Card.Body>
            <Card.Footer>
                <div className="d-flex justify-content-between mt-4 text-muted">
                    <span>Subtotal ({references.length} refs)</span>
                    <span>${total.toLocaleString()}</span>
                </div>

                <div className="d-flex justify-content-between mt-2 mb-4 align-items-center">
                    <span className="fw-bold">TOTAL ACUMULADO</span>
                    <h4 className="text-primary fw-bold mb-0">${total.toLocaleString()}</h4>
                </div>

                <Alert variant="info" className="d-flex align-items-center py-2 border-0" >
                    Asegúrate de que el total coincida con el monto de tu orden antes de proceder.
                </Alert>
            </Card.Footer>
        </Card>
    );
};