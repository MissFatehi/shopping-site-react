const ProductCard=()=>{

    return(
     <section className="w-60 h-80 flex flex-col justify-between rounded-md overflow-hidden">
        <div className="w-full h-[80%] flex justify-center items-center bg-[#fef2f2] rounded-md ">
            <img src="" alt="" className="w-1/2 h-1/2"/>
            </div>
            <div className="w-full">
                <p>
                    <span className="productName"></span>
                    <span className="productPrice"></span>
                </p>
                <p className="text-green-500 text-xl">*****</p>
            </div>

     </section>
    )
}
export default ProductCard