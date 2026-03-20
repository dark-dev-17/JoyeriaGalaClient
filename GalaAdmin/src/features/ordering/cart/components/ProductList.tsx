import React from 'react';
import { Row, Col, Card } from 'react-bootstrap';
import ProductItem from './ProductItem';
import type { CartItem } from '../types/CartTypes';

interface ProductListProps {
    items: CartItem[];
    onDecrement: (itemSerieId: string, serieCode: string) => void;
    onIncrement: (itemSerieId: string, serieCode: string) => void;
}

const ProductList: React.FC<ProductListProps> = ({ items, onDecrement, onIncrement }) => {
    return (
        <Card className="shadow-sm">
            <Card.Body>
                {/* Encabezados de la Tabla */}
                <Row className="text-muted border-bottom fw-bold fs-xs">
                    <Col xs={7} >PRODUCTO</Col>
                    <Col xs={1}>PRECIO</Col>
                    <Col xs={3}>CANTIDAD</Col>
                    <Col xs={1}>TOTAL</Col>
                </Row>

                {/* Lista de Productos */}
                {items.map((item) => (
                    <ProductItem
                        key={item.itemSerieId}
                        item={item}
                        onDecrement={onDecrement}
                        onIncrement={onIncrement}
                    />
                ))}

            </Card.Body>
        </Card>
    );
};

export default ProductList;