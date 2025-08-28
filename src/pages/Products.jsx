
import React, { useEffect, useState,useMemo } from 'react'
import { useLocation } from 'react-router-dom';
import { deleteProduct, getAllProducts } from '../api/productService';
import ProductCard from '../components/ProductCard';

const Products = () => {
    const [products,setProducts]=useState([]);
    const [deletingId, setDeletingId] = useState(null);

    //loading state to show feedback during fetch
    const[loading,setLoading]=useState(true);

    //capture any error thrown during fetch
    const[error,setError]=useState('');


    //access current url to read ? q =for search
    const location=useLocation();
    const params=new URLSearchParams(location.search);
    const query=(params.get('q')||'').toLowerCase();
    const cat=(params.get('cat')||'').toLowerCase();

    //fetch all products from api
    const load=async ()=>{
        try{
            setLoading(true); //set loading before request
            const data=await getAllProducts();//from get all
            setProducts(data) //update state with products

        }catch(err){
            setError(err.message);//stroe error msg
        }finally{
            setLoading(false); //end loading regardless of sucess/failure
        }
    };
    //initial load on mount
    useEffect(()=>{
        load();
    },[]);

    //filter products whenever query or products change
    const filtered =useMemo(()=>{
        let list = products;
        if (cat) {
            list = list.filter((p)=> p.category.toLowerCase() === cat);
        }
        if(!query) return list; //no text search
        return list.filter((p)=>
            p.title.toLowerCase().includes(query) ||
            p.category.toLowerCase().includes(query)
        );
    },[products,query,cat]);

    //dlete handler call api reloads list
    const handleDelete=async(id)=>{
        if(!window.confirm('Delete this product?')) return;
        setDeletingId(id);
        try{
            await deleteProduct(id);
            await load(); //reload list after delete
        }catch(err){
            alert(err.message);
        } finally {
            setDeletingId(null);
        }
    };

    //render states: loading /error /empty /list
    if(loading) return <div style={{padding:'2rem'}}>Loading products...</div>;
    if(error) return <div style={{padding:'2rem',color:'red'}}>{error}</div>;
    


  return (
    <div style={{padding:'2rem'}}>
        <h2>Products</h2>
        <div className='products-grid'>
            {filtered.length===0 ?(<p>NO products found.</p>):(
                filtered.map((p)=>(
                    <ProductCard key={p.id} product={p} onDelete={handleDelete} isDeleting={deletingId===p.id} />
                ))
            )}
        </div>
    </div>
  );
};

export default Products