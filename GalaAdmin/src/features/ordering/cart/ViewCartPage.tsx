import React, { useState, useMemo, useEffect } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import type { CartItem } from './types/CartTypes';
import AddProductForm from './forms/AddProductForm';
import ProductList from './components/ProductList';
import OrderSummary from './components/OrderSummary';
import { useParams } from 'react-router-dom';
import { useOrder } from '../../../hooks/ordering/useOrder';
import { useToast } from '../../../hooks/useNotifications/useToast';
import type { SalesOrderDTO } from '../../../api/GalaJewerlyClient';

const ViewCartPage: React.FC = () => {
    const { orderId } = useParams();
    const { errorToast, successToast } = useToast();
    const { getDetails, addLine, removeQuantityItem, applyDiscount } = useOrder();
    const [order, setOrder] = useState<SalesOrderDTO|null>()

    const [cartItems, setCartItems] = useState<CartItem[]>([]);

    // // Memoization del subtotal para optimizar
    // const subtotal = useMemo(() => {
    //     return cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    // }, [cartItems]);

    const handleRemoveItem = async (lineId: string, itemSerieId: string, serieCode: string) => {
        // setCartItems(prevItems => prevItems.filter(item => item.serieCode !== sku));
        try {
            const order = await removeQuantityItem(orderId ?? "", itemSerieId,  1);
            await getOrderDetails(); 
            successToast(`Articulo ${serieCode} eliminado`)
        } catch (error: any) {
            if(error.detail != undefined) {
                errorToast(`❌ ${error.detail}`);
            }
        }
    };

    // Función de ejemplo, normalmente haría una llamada API para obtener el producto
    const handleAddProduct = async (itemSerieId: string, serieCode: string) => {
        try {
            const order = await addLine(itemSerieId, orderId ?? "", 1);
            await getOrderDetails(); 
            successToast(`Articulo ${serieCode} agregado`)
        } catch (error: any) {
            if(error.detail != undefined) {
                errorToast(`❌ ${error.detail}`);
            }
        }
    };

    const handleApplyCoupon = async (discount: number) => {
        try {
            const order = await applyDiscount(orderId ?? "", discount);
            await getOrderDetails(); 
            successToast(`Descuento aplicado`)
        } catch (error: any) {
            if(error.detail != undefined) {
                errorToast(`❌ ${error.detail}`);
            }
        }
    };

    const getOrderDetails = async () =>{
        const orderD = await getDetails(orderId ?? "");
        setOrder(orderD)
        const lines = orderD.lines?.map(line => ({
            itemSerieId: line.itemSerieId,
            serieCode: line.serieCode,
            name: line.descripcion,
            price: line.unitPrice,
            quantity: line.quantity
        } as CartItem))

        setCartItems(lines ?? [])
    }

    useEffect(()=>{
        getOrderDetails();
    },[])

    return (
        <>
            <Container className="my-5">
                <h1 className="mb-4">Carrito de Compra</h1>

                <Row>
                    {/* Columna Izquierda: Lista de Productos y Datos del Cliente */}
                    <Col md={8}>
                        {/* <ClientInfo data={clientData} /> */}
                        <AddProductForm onAddProduct={handleAddProduct} />
                        <ProductList
                            items={cartItems}
                            onDecrement={(itemSerieId, serieCode) => handleRemoveItem("", itemSerieId, serieCode)}
                            onIncrement={(itemSerieId, serieCode)=> handleAddProduct(itemSerieId, serieCode)}
                        />
                        
                    </Col>

                    {/* Columna Derecha: Resumen del Pedido */}
                    <Col md={4}>
                        <OrderSummary
                            subtotal={order?.subTotal ?? 0}
                            discount={order?.discountPercentaje ?? 0}
                            discountTotal={order?.discountTotal ?? 0}
                            total={order?.total ?? 0}
                            onApplyCoupon={handleApplyCoupon}
                        />
                    </Col>
                </Row>
            </Container>
        </>
    );
};

export default ViewCartPage;