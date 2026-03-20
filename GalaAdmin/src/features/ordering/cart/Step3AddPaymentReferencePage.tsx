import { useEffect, useState } from "react";
import { Button, Card, Col, Container, Row } from "react-bootstrap";
import type { SalesOrderDTO } from "../../../api/GalaJewerlyClient";
import { useOrder } from "../../../hooks/ordering/useOrder";
import { useParams } from "react-router-dom";
import AddPaymentReferenceForm from "./forms/AddPaymentReferenceForm";
import { PaymentSummary } from "./components/PaymentSummary";

const Step3AddPaymentReferencePage = () => {
    const { orderId } = useParams();
    const { getDetails, addLine, removeQuantityItem, applyDiscount } = useOrder();
    const [order, setOrder] = useState<SalesOrderDTO | null>()


    const getOrderDetails = async () => {
        const orderD = await getDetails(orderId ?? "");
        setOrder(orderD)
    }

    useEffect(() => {
        getOrderDetails();
    }, [])

    return (
        <Container className="my-5">
            <h1 className="mb-4">Elige tu método de pago</h1>
            <Row className="gx-5">
                {/* Sección de Pago */}
                <Col lg={7}>
                    <Card className="">
                        <Card.Body className="">
                            <h5 className="mb-4 fw-bold">¿Cómo realizaste tu pago?</h5>

                            {/* <PaymentMethodSelector activeMethod={method} onChange={setMethod} /> */}
                            <AddPaymentReferenceForm ></AddPaymentReferenceForm>
                            
                        </Card.Body>

                        <Card.Footer className="bg-light border-0 p-4 d-flex justify-content-end align-items-center gap-4">
                            <Button variant="link" size="lg" className="text-decoration-none text-secondary ">
                                Regresar al carrito
                            </Button>
                            <Button variant="primary" size="lg" className="">
                                Registrar Pago
                            </Button>
                        </Card.Footer>
                    </Card>

                </Col>

                {/* Sidebar de Resumen */}
                <Col lg={5}>
                    {/* <Card>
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
                    </Card> */}
                    <PaymentSummary references={[
                        {
                            id: "asdasasdasdasdasd",
                            type: "Transferencia",
                            bank: "BBVA",
                            referenceNumber: "000011",
                            amount: 500,
                            date: "2025-01-12",
                        },
                        {
                            id: "asdasdadasafdfdfdfdfsd",
                            type: "Efectivo",
                            bank: "BBVA",
                            referenceNumber: "000011",
                            amount: 500,
                            date: "2025-01-12",
                        }
                    ]} onDelete={(props) => console.log(props)}></PaymentSummary>
                </Col>
            </Row>
        </Container>
    )
}

export default Step3AddPaymentReferencePage;