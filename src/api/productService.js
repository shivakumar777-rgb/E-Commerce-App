const API_URL='https://fakestoreapi.com/products';

//Get: Fetch all products
export const getAllProducts= async ()=>{
    const res=await fetch(API_URL); //perfrom network request
    if(!res.ok)throw new Error('Failed to fetch products')// basic error handling
    return res.json(); 
}

//Get: Fetch a single product by id
export const getProductById=async (id)=>{
    const res=await fetch(`${API_URL}/${id}`) //fetch specific product
    if(!res.ok) throw new Error("Falied to fetch product")
     return res.json();
    }

//Post :create a new product
export const createProduct=async (product)=>{
    const res=await fetch(API_URL,{
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify(product),
    });
    if(!res.ok)throw new Error("Failed to create Product");
    return res.json(); 
}

//Put: update an existing product by id
export const updateProduct= async (id,product)=>{
    const res=await fetch(`${API_URL}/${id}`,{
        method:'PUT',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify(product),
    });
    if(!res.ok) throw new Error("Failed to update product")
        return res.json();
}
//Delete :remove product by id
export const deleteProduct= async (id)=>{
    const res=await fetch(`${API_URL}/${id}`,{
        method:'DELETE'
    });

    if(!res.ok) throw new Error("Failed to delete product")
    return res.json(); 
    } 
