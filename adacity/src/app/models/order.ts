export interface OrderModel {
    orderStatus: number;
    orderId: number;
    address: string;
    status: string; 
    modifiedDate: string;
    platformLogo: string | null;
}

export interface GetAllOrderResponse {
    isSuccess: boolean
    message: string
    data: OrderModel[]
    statusCode: number
}