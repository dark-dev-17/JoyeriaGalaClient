import React, { useState } from 'react';
import { Card, Form, Button, InputGroup, Modal, Row, Col } from 'react-bootstrap';
import { PlusCircleFill } from 'react-bootstrap-icons';
import { useItem } from '../../../../hooks/item/useItem';
import { useToast } from '../../../../hooks/useNotifications/useToast';
import type { ItemSeriePublicDTO } from '../../../../api/GalaJewerlyClient';
import { FiPlus } from "react-icons/fi";

const AddProductForm: React.FC<{ onAddProduct: (itemSerieId: string, serieCode: string) => void }> = ({ onAddProduct }) => {
    const [code, setCode] = useState('');
    const [openSelectMultiSerieModel, setOpenSelectMultiSerieModel] = useState<boolean>(false)
    const [items, setItems] = useState<ItemSeriePublicDTO[]>([])
    const itemhook = useItem();
    const { errorToast, successToast } = useToast();

    const getItemSerieInfo = async () => {
        try {
            const result = await itemhook.getSeriesBySerieCode(code)
            setItems([])
            if (result.length == 1) {
                onAddProduct(result[0].id ?? "", result[0].serieCode ?? "")
            } else if (result.length > 1) {
                setItems(result)
                setOpenSelectMultiSerieModel(true)
            }
            else {
                errorToast("no se encontro ninguna serie")
            }
            console.log(result)
        } catch (error: any) {
            if(error. status && error.status === 404){
                errorToast("no se encontro ninguna serie")
            }
        }
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (code.trim()) {
            getItemSerieInfo();
        }
    };

    return (
        <>
            <Card className="mb-4 p-3 shadow-sm">
                <div className="row">
                    <div className='col-lg-6 col-sm-12'>
                        <h5 className="mb-3">Agregar Producto</h5>
                        <p className="text-muted small">Ingrese el código del producto para agregarlo al carrito.</p>
                    </div>
                    <div className='col-lg-6 col-sm-12 d-flex justify-content-center align-items-center'>
                        <Form onSubmit={handleSubmit}>
                            <InputGroup>
                                <Form.Control
                                    type="text"
                                    placeholder="Escribe el código aquí"
                                    value={code}
                                    onChange={(e) => setCode(e.target.value)}
                                />
                                <Button variant="primary" type="submit" className="d-flex align-items-center">
                                    <PlusCircleFill className="me-1" /> Agregar
                                </Button>
                            </InputGroup>
                        </Form>
                    </div>
                </div>
            </Card>
            <Modal
                show={openSelectMultiSerieModel}
                onHide={() => setOpenSelectMultiSerieModel(false)}
                // size={"sm"}
                scrollable={true}
                centered={true}
                aria-labelledby={`label-list-series`}
            >
                <Modal.Header closeButton>
                    <Modal.Title as="h5">
                        Selecciona una opcion del producto: {code}
                    </Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Row className="text-muted border-bottom fw-bold fs-xs">
                        <Col xs={8}>PRODUCTO</Col>
                        <Col xs={2}>PRECIO</Col>
                        <Col xs={2}></Col>
                    </Row>
                    {items.map((item) => (
                        <Row className="align-items-center py-2 border-bottom">
                            <Col xs={8} className="d-flex align-items-center">
                                <div className=" ">
                                    <h5 className="lh-sm mb-1">
                                        <span className="hover-effect-underline fs-xs">{item.description}</span>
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
                            <Col xs={2}>
                                <span className="fs-xs">${(item.saleUnitPrice ?? 0).toFixed(2)}</span>
                            </Col>

                            {/* Columna de Total y Eliminar */}
                            <Col xs={2}>
                                <button type="button" 
                                className="btn btn-icon btn-sm product-card-button btn-secondary ms-auto " 
                                aria-label="Increment quantity" 
                                onClick={()=> {
                                    onAddProduct(item.id ?? "", item.serieCode ?? ""); 
                                    setOpenSelectMultiSerieModel(false)
                                }}
                                >
                                    <FiPlus />
                                </button>
                            </Col>
                        </Row>
                    ))}

                </Modal.Body>
            </Modal>
        </>

    );
};

export default AddProductForm;