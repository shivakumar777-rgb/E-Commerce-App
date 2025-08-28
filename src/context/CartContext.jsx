//global state managment using react contextapi
//provides  cart state +actions(add ,remove,update,qty,clear


import React from 'react'
import {createContext,useContext,useEffect,useReducer} from 'react'

//create a context object that will hold cart state and actions
const CartContext=createContext();

//Helper to load initial cart state from localstorage
const loadCart=()=>{
    try{
        const raw=localStorage.getItem('cart')//get serialized cart
        return raw ?JSON.parse(raw):[]; //parse or default empty
    }catch{
        return [];
    }
};

//cart reducer defines how state changes based on actions
const cartReducer=(state,action)=>{

    switch(action.type){
        case'ADD':{
            //check if item alredy in cart
            const exists=state.find((it)=>it.id===action.item.id);
            if(exists){

                return state.map((it)=>
                    it.id===action.item.id?{...it,qty:it.qty+action.qty}:it
            );
            }
            //otherwise add new item with inital quantity
            return[...state,{...action.item,qty:action.qty}];
        }

        case 'REMOVE':
            //filter out the iem with the give id
            return state.filter((it)=>it.id !==action.id);
            
        case 'SET_QTY':
            //set quantity directly(min 1)
            return state.map((it)=>
            it.id===action.id?{...it,qty:Math.max(1,action.qty)}:it
            );
        case 'CLEAR':
            //empty cart 
            return [];
        default :
            return state; //unknown action returns current state.

    }
};

//Provider components wraps children and supplies cart state+actions
export const CartProvider=({children})=>{

    const[cart,dispatch]=useReducer(cartReducer,[],loadCart);

    //persist to localstorage whenever cart changes
    useEffect(()=>{
        localStorage.setItem('cart',JSON.stringify(cart));
    },[cart]);

    //Derived totals: count of items and total price
    const itemCount=cart.reduce((sum,it)=>sum+it.qty,0)
    const total=cart.reduce((sum,it)=>sum+it.price*it.qty,0);

    //public api:actions to modify cart
    const addToCart=(item,qty=1)=>dispatch({type:'ADD',item,qty});
    const removeFromCart=(id)=>dispatch({type:'REMOVE',id});
    const setQty=(id,qty)=>dispatch({type:'SET_QTY',id,qty});
    const clearCart=()=>dispatch({type:'CLEAR'});

    //provides state and actions to descendants
    return(
        <CartContext.Provider value={{cart,itemCount,total,addToCart,removeFromCart,setQty,clearCart}}>
            {children}
            
        </CartContext.Provider>
    );
};
//custom hook to consume the cart conext
export const useCart=()=>useContext(CartContext);

