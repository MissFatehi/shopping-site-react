import { Outlet } from "react-router"
import AnimatedBar from "./components/animatedBar"
import Banner from "./components/Banner"
import BestSelling from "./components/BestSelling"
import Footer from "./components/Footer"
import Join from "./components/Join"
import LatestProducts from "./components/LatestProducts"
import NavBar from "./components/NavBar"
import ProductCard from "./components/ProductCard"
import Specifications from "./components/Specifications"
import { useEffect, useState } from "react"
import { CgLayoutGrid } from "react-icons/cg"

const App = ()=>{

  
  const fetchProducts = useProductStore((state)=> state.fetchProducts);
   const products = useProductStore((state)=> state.products);
 useEffect(()=>{
    fetchProducts();
  },[fetchProducts])

  return(
    <>
     <NavBar/>
     <main className="w-[85%] flex flex-col items-center">
             <Banner/>
             <AnimatedBar/>
             <LatestProducts />
             <BestSelling />
             <Specifications/>
             <Join/>
     </main>
     <Footer/>
    </>
     )
  
}

export default App