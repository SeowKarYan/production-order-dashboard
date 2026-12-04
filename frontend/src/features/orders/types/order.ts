export type createOrdersRequest = {
    product_name: string;
    quantity: number;
    status: string;
    due_date: string;
}

export type updateOrdersRequest = {
    status: string;
}

export type Order = {
    id: string;
    product_name: string;
    quantity: number;
    status: string;
    due_date: string;
}