import React from 'react';
import { Card, Row, Col } from 'react-bootstrap';
import type { ClientData } from '../types/CartTypes';

interface ClientInfoProps {
    data: ClientData;
}

const ClientInfo: React.FC<ClientInfoProps> = ({ data }) => {
    const InfoRow: React.FC<{ label: string; value: string }> = ({ label, value }) => (
        <>
            <Col xs={4} className="text-muted small">{label}</Col>
            <Col xs={8} className="fw-bold small">{value}</Col>
        </>
    );

    return (
        <Card className="mb-4 p-3 shadow-sm">
            <Card.Title as="h5" className="mb-3">Datos del Cliente</Card.Title>
            {/* Contenedor con layout de dos columnas usando grid de Bootstrap */}
            <div className="row">
                {/* Columna Izquierda: Nombre y Email */}
                <div className="col-md-6">
                    {/* Nombre */}
                    <div className="mb-3">
                        <small className="text-muted d-block">Nombre</small>
                        <span className="">{data.name}</span>
                    </div>

                    {/* Email */}
                    <div className="mb-md-0 mb-3"> {/* mb-md-0 quita el margen inferior en pantallas medianas y mayores */}
                        <small className="text-muted d-block">Email</small>
                        <span className="">{data.email}</span>
                    </div>
                </div>

                {/* Columna Derecha: ID/RFC y Teléfono */}
                <div className="col-md-6">
                    {/* ID/RFC */}
                    <div className="mb-3">
                        <small className="text-muted d-block">ID/RFC</small>
                        <span className="">{data.idRfc}</span>
                    </div>

                    {/* Teléfono */}
                    <div>
                        <small className="text-muted d-block">Teléfono</small>
                        <span className="">{data.phone}</span>
                    </div>
                </div>
            </div>
        </Card>
    );
};

export default ClientInfo;