export interface CartItem {
    itemSerieId: string
    serieCode: string;
    name: string;
    price: number;
    quantity: number;
    image: string;
}

export interface ClientData {
    name: string;
    idRfc: string;
    email: string;
    phone: string;
}