import { create } from 'zustand'
import {getProducts,getProduct} from '../api/productApi'

const useProductStore = create((set)=>({
    //my states
products:[],
product:null,
loading: false,
error:null,

//actions to update states
fetchProducts : async ()=>{
   try{
   set({loading:true,error:null});
   const data = await getProducts();
   set({
    products:data,
    loading:false,
   })
   }catch(err){
set({
    error: err.message,
    loading:false,
})
   }
}
,
fetchProductById : async (id)=>{
try{
set({
    loading:true,
    error:null
})
const data = await getProduct(id);
set({
loading:false,
product:data,
})
}catch(err){
set({
    loading:false,
    error: err.message,
})
}}


}))
export default useProductStore;