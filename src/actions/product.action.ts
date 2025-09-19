import axios from "axios"

export async function getProducts(filters: { category: string }) {
    const cat = filters.category ? `/category/${filters.category}` : "";

    const res = await axios.get(`https://dummyjson.com/products${cat}`);
    const products = res.data.products;
    return products
}

export async function getCategories() {
    const res = await axios.get(`https://dummyjson.com/products/category-list`);
    const categories = res.data;
    return categories
}