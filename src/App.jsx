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

  const URL = "https://api.escuelajs.co/api/v1/products?categoryId=2";

  const [data, setData] = useState([]); // ۱. ایجاد state برای نگهداری داده‌ها
  const [loading, setLoading] = useState(true);
useEffect(()=>{
 const fetchData = async () => {

      try {
        const response = await fetch(URL);
        const result = await response.json();
        console.log(result);
        setData(result); // ۳. با تغییر state، جدول به صورت خودکار رندر می‌شود
        setLoading(false);
        
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
},[])

  return(
    <>
     <NavBar/>
     <main className="w-[85%] flex flex-col items-center">
             <Banner/>
             <AnimatedBar/>
             <LatestProducts/>
             <BestSelling/>
             <Specifications/>
             <Join/>
     </main>
     <Footer/>
    </>
     )
  
}

export default App