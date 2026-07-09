import { useEffect } from "react";
import ProductCard from "../components/ProductCard";
import useProductStore from "../store/productStore";

const Products = () => {

  const products = useProductStore((state)=> state.products);

  return (
    <>
      <p className="text-3xl mb-10">All Products</p>
    
      <section className="grid grid-cols-4 gap-10">
       {products.map((product)=>{
       return <ProductCard
        key={product.id}
         {...product}
          />
       })}
      </section>

      
    </>
  );
};
export default Products;
