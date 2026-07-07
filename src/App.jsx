import { Outlet } from "react-router"
import AnimatedBar from "./components/animatedBar"
import Banner from "./components/Banner"
import BestSelling from "./components/BestSelling"
import Join from "./components/Join"
import LatestProducts from "./components/LatestProducts"
import ProductCard from "./components/ProductCard"
import Specifications from "./components/Specifications"
import { useEffect, useState } from "react"
import { CgLayoutGrid } from "react-icons/cg"
import useProductStore from "./store/productStore"

const App = ()=>{

  const fetchProducts = useProductStore((state)=> state.fetchProducts);
  useEffect(()=>{
    fetchProducts();
  },[fetchProducts])

  return(

     
     <main className="w-[85%] flex flex-col items-center">
             <Banner/>
             <AnimatedBar/>
             <LatestProducts />
             <BestSelling />
             <Specifications/>
             <Join/>
     </main>
    

     )
  
}

export default App