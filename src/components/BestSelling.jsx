import useProductStore from "../store/productStore"
import ProductCard from "./ProductCard";

const BestSelling=()=>{

   const products = useProductStore((state)=> state.products);
  
    return(
        <div className="w-full py-20 px-2 text-center">
        <h2 className="font-bold">BestSelling</h2>
        <p className="text-[14px] mb-10">Showing 8 of 12 products &nbsp; &nbsp; &nbsp;<span className="text-green-600"><a href="">View more</a></span></p>
         <section className="latestProducts w-full grid grid-cols-4 justify-center items-center">
            {products.map((product,index)=>{
                if(index<=7)
               return <ProductCard
               key={product.id}
               {...product}
               />
            })}
         </section>
        </div>
    )
}
export default BestSelling