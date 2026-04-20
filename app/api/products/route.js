import { getAllProducts, createProduct } from "../../../lib/queries/products";

export async function GET() {
    const products = await getAllProducts();
    return Response.json({status: "ok"});
}

export async function POST() {
    const body = await req.json();
    const product = await createProduct(body);
    return Response.json(product);
}