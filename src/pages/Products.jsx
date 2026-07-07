import { useEffect } from "react";
import ProductCard from "../components/ProductCard";
import useProductStore from "../store/productStore";

const Products = () => {

  const fetchProducts = useProductStore((state)=> state.fetchProducts);
  const products = useProductStore((state)=> state.products);
 useEffect(()=>{
    fetchProducts();
  },[fetchProducts]);

  return (
    <>
      <p>All Products</p>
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
