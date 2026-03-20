import React from 'react';
import { Row, Col } from 'react-bootstrap';
import type { CartItem } from '../types/CartTypes';
import CountInput from '../../../../components/CountInput';

interface ProductItemProps {
    item: CartItem;
    onDecrement: (itemSerieId: string, serieCode: string) => void;
    onIncrement: (itemSerieId: string, serieCode: string) => void;
}

const ProductItem: React.FC<ProductItemProps> = ({ item, onDecrement, onIncrement }) => {
    const total = item.price * item.quantity;

    return (
        <Row className="align-items-center py-2 border-bottom">
            {/* Columna de Producto */}
            <Col xs={7} className="d-flex align-items-center">
                {/* <Image src={item.image} style={{ width: '50px', height: '50px', objectFit: 'cover' }} rounded className="me-3" /> */}
                {/* <div>
                    <strong className="fs-xs text-dark-emphasis fw-medium">{item.name}</strong>
                    <small className="text-muted fs-xs ">SKU: {item.sku}</small>
                </div> */}
                <div className=" ">
                    <h5 className="lh-sm mb-1">
                        <span className="hover-effect-underline fs-xs">{item.name}</span>
                    </h5>
                    <ul className="list-unstyled gap-1 fs-xs mb-0">
                        <li>
                            <span className="text-body-secondary">Serie:</span>
                            <span className="text-dark-emphasis fw-medium">{item.serieCode}</span>
                        </li>
                    </ul>
                </div>
            </Col>

            {/* Columna de Precio */}
            <Col xs={1}>
                <span className="fs-xs">${item.price.toFixed(2)}</span>
            </Col>

            {/* Columna de Cantidad */}
            <Col xs={3}>
                <CountInput
                    value={item.quantity}
                    onDecrement={(value) => onDecrement(item.itemSerieId, item.serieCode)}
                    onIncrement={(value) => onIncrement(item.itemSerieId, item.serieCode)}
                >

                </CountInput>
            </Col>

            {/* Columna de Total y Eliminar */}
            <Col xs={1}>
                <span className='fs-xs'>${total.toFixed(2)}</span>
            </Col>
        </Row>
    );
};

export default ProductItem;