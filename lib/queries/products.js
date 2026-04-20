import {pool} from "../db";

export async function getAllProducts() {
    const res = await pool.query('SELECT * FROM products');
    return res.rows;
}

export async function createProduct({name,price}) {
     const res = await pool.query(
        'INSERT INTO products(name, price) VALUES($1, $2) RETURNING *',[name,price]
     );
     return res.rows[0];
}