import useProductStore from "../store/productStore"
import ProductCard from "./ProductCard"

const LatestProducts=({})=>{

  const products = useProductStore((state)=> state.products);
 

    return(
        <div className="w-full py-20 text-center">
        <h2 className="font-bold">LatestProducts</h2>
        <p className="text-[14px] mb-10">Showing 4 of 12 products &nbsp; &nbsp; &nbsp;<span className="text-green-600"><a href="">View more</a></span></p>
         <section className="latestProducts w-full flex justify-center gap-10">
         {products.map((product,index)=>{
            if(index<=3)
       return <ProductCard
        key={product.id}
         {...product}
          />
          })}
         </section>
        </div>
    )
}
export default LatestProducts;