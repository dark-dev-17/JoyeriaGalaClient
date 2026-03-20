import { useParams } from "react-router-dom";
// import { useToast } from "../../../hooks/useNotifications/useToast";
import { useOrder } from "../../../hooks/ordering/useOrder";
import type { SalesOrderDTO } from "../../../api/GalaJewerlyClient";
import { useEffect, useState } from "react";
import { Button, Card, Col, Container, Form, Row } from "react-bootstrap";

const Step3Payement = () => {
    const { orderId } = useParams();
    // const { errorToast, successToast } = useToast();
    const { getDetails, addLine, removeQuantityItem, applyDiscount } = useOrder();
    const [order, setOrder] = useState<SalesOrderDTO | null>()


    const getOrderDetails = async () => {
        const orderD = await getDetails(orderId ?? "");
        setOrder(orderD)
    }

    useEffect(() => {
        getOrderDetails();
    }, [])

    const [paymentMethod, setPaymentMethod] = useState<'PUE' | 'PPD'>('PUE');

    // const products: Product[] = [
    //     {
    //         id: 1,
    //         name: 'Zapatilla Deportiva PRO',
    //         detail: 'Talla: 42, Color: Rojo/Negro',
    //         price: 120.00,
    //         image: 'https://via.placeholder.com/64/000/fff?text=Shoe'
    //     },
    //     {
    //         id: 2,
    //         name: 'Reloj Clásico de Acero',
    //         detail: 'Modelo: T-800',
    //         price: 250.00,
    //         image: 'https://via.placeholder.com/64/eee/000?text=Watch'
    //     }
    // ];

    // const totals = { subtotal: 370.00, shipping: 10.00, taxRate: 0.16 };

    return (
        <Container className="my-5">
            <h1 className="mb-4">Elige tu método de pago</h1>
            <Row className="gx-5">
                {/* Sección de Pago */}
                <Col lg={7}>
                    <h2 className="fw-bold mb-4"></h2>

                    <Form>
                        <div
                            className={`p-4 mb-3 border rounded-3 cursor-pointer ${paymentMethod === 'PUE' ? 'border-primary border-2' : ''}`}
                            onClick={() => setPaymentMethod('PUE')}
                            style={{ cursor: 'pointer' }}
                        >
                            <Form.Check
                                type="radio"
                                id="pue"
                                label={<span className="fw-bold h6">Contado (Pago en Una Exhibición - PUE)</span>}
                                checked={paymentMethod === 'PUE'}
                                onChange={() => setPaymentMethod('PUE')}
                            />
                            <p className="text-muted ms-4 mb-0 small">
                                Paga el total en una sola exhibición. Ideal para liquidar tu compra de inmediato.
                            </p>
                        </div>

                        <div
                            className={`p-4 mb-4 border rounded-3 ${paymentMethod === 'PPD' ? 'border-primary border-2' : ''}`}
                            onClick={() => setPaymentMethod('PPD')}
                            style={{ cursor: 'pointer' }}
                        >
                            <Form.Check
                                type="radio"
                                id="ppd"
                                label={<span className="fw-bold h6">Diferido o en Parcialidades (PPD)</span>}
                                checked={paymentMethod === 'PPD'}
                                onChange={() => setPaymentMethod('PPD')}
                            />
                            <p className="text-muted ms-4 mb-0 small">
                                Paga a crédito o en un plan de pagos. Se mostrarán las opciones disponibles al continuar.
                            </p>
                        </div>

                        <div className="d-flex justify-content-between align-items-center mt-5 mb-5">
                            <Button variant="link" className="text-decoration-none text-dark fw-bold p-0">
                                Regresar a carrito
                            </Button>
                            <Button variant="primary" className="px-4 py-2 fw-bold" style={{ borderRadius: '8px' }}>
                                Agregar referencia de pago
                            </Button>
                        </div>
                    </Form>
                </Col>

                {/* Sidebar de Resumen */}
                <Col lg={5}>
                    <Card>
                        <Card.Body>
                            <h5 className="mb-3">Resumen del Pedido</h5>
                            <ul className="list-unstyled fs-sm gap-3 mb-0">
                                <li className="d-flex justify-content-between">Subtotal : <span className="text-dark-emphasis fw-medium ms-1">${order?.subTotal?.toFixed(2)}</span></li>
                                <li className="d-flex justify-content-between">Descuentos ({order?.discountPercentaje}%) : <span className="text-danger fw-medium ms-1">-${order?.discountTotal?.toFixed(2)}</span></li>
                            </ul>
                            <div className="border-top mt-4 ">
                                <div className="d-flex justify-content-between mb-3 mt-3">
                                    <span className="fs-sm">Total estimado</span>
                                    <span className="h5 mb-0">${order?.total?.toFixed(2)}</span>
                                </div>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
}

export default Step3Payement;