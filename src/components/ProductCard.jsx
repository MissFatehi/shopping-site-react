import { Link, useParams } from "react-router";

const ProductCard=({id,title,images,price})=>{

    

    return(
        <Link to={`/products/${id}`}>
        <section className="w-62 h-80 flex flex-col justify-between rounded-md overflow-hidden">
        <div className="w-full h-[85%] flex justify-center items-center bg-[#f1ecec] rounded-md ">
            <img src={images[0]} alt={title} className="w-full h-full"/>
            </div>
            <div className="w-full">
                <p className="flex justify-between">
                    <span className="productName">{title.split(" ").slice(0, 2).join(" ")}</span>
                    <span className="productPrice">{price}$</span>
                </p>
                <p className="text-green-500 text-xl">*****</p>
            </div>

     </section>
        </Link>
     
    )
}
export default ProductCard;