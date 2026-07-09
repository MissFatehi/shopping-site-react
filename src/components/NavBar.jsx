import { BsCart2 } from "react-icons/bs"
import { CiSearch } from "react-icons/ci"
import { Link } from "react-router"
import { useCartStore } from "../store/cartStore"

const NavBar = ()=>{

    const {cart} = useCartStore();
    const totalItems = cart.reduce(
        (total,item)=> total + item.quantity,0
    )

    return(
     <nav className="w-full h-fit flex justify-between items-center px-30 py-5 border-b border-b-[rgba(0,0,0,0.3)]">
        <a className="relative text-4xl font-semibold text-slate-700" href="/"><span className="text-green-600">go</span>cart<span className="text-green-600 text-5xl leading-0">.</span><p className="absolute text-xs font-semibold -top-1 -right-8 px-3 p-0.5 rounded-full flex items-center gap-2 text-white bg-green-500">plus</p></a>
       
<div className="flex justify-center gap-10">
<ul className="flex gap-5 text-xl text-gray-700">
            <li><Link to="/">Home</Link></li>    
            <li><Link to="/products" >Shop</Link></li>
            <li><Link to="/">About</Link></li>
            <li><Link to="/">Contact</Link></li>
        </ul>
        <form action="" className="flex gap-2 justify-center items-center px-4 py-2 bg-[#f9f3f4] rounded-3xl">
            <CiSearch />
            <input type="search" placeholder="search product ..." className="outline-0" />
        </form>
        <Link to="/cart">
        <div className="cart flex relative text-gray-600 text-[16px">
            <BsCart2 />
            <span className="absolute bottom-5 right-6 text-sm bg-green-700 text-white p-1 rounded-full">{totalItems}</span>
            <p>Cart</p>
        </div>
        </Link>
        <button className="bg-[#615fff] hover:bg-[#4f39f6] text-white px-6 py-2 rounded-3xl" >Login</button>
</div>        
     </nav>
    )
}

export default NavBar
