import {Products} from "../data/product"

export async function getProducts() {
    await new Promise((res) => setTimeout(res, 1000))

    return Products;
}