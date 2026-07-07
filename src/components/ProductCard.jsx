
const ProductCard=({id,title,images,price})=>{

    return(
     <section className="w-62 h-80 flex flex-col justify-between rounded-md overflow-hidden">
        <div className="w-full h-[85%] flex justify-center items-center bg-[#f1ecec] rounded-md ">
            <img src={images[0]} alt={title} className="w-1/2 h-1/2"/>
            </div>
            <div className="w-full">
                <p className="flex justify-between">
                    <span className="productName">{title.split(" ").slice(0, 2).join(" ")}</span>
                    <span className="productPrice">{price}$</span>
                </p>
                <p className="text-green-500 text-xl">*****</p>
            </div>

     </section>
    )
}
export default ProductCard;