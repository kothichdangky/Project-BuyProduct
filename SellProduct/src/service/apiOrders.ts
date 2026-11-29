import { Order, type OrderInter } from "../data/order";

export async function getOrder(){
    await new Promise((res)=>setTimeout(res,1000));

    return Order;
} 

export async function createNewOrder(order:OrderInter) {
    Order.push(order)
}