const Footer = ()=>{

    return(
<section className="w-[85%] flex flex-col gap-5 leading-7">
    <div className="w-full flex justify-between items-center">
        <div className="w-[35%]">
            <nav className="w-full h-fit flex justify-between items-center px-30 py-5 border-b border-b-[rgba(0,0,0,0.3)]">
        <a className="relative text-4xl font-semibold text-slate-700" href="/"><span className="text-green-600">go</span>cart<span className="text-green-600 text-5xl leading-0"></span>.</a>
        </nav>
        <p>Welcome to gocart, your ultimate destination for the latest and smartest gadgets. From smartphones and smartwatches to essential accessories, we bring you the best in innovation — all in one place.</p>
        
        <div className="flex justify-start gap-2">
            <div className="w-10 h-10 bg-[#f5f5f5] rounded-full"><a href=""></a></div>  
            <div className="w-10 h-10 bg-[#f5f5f5] rounded-full"><a href=""></a></div>
            <div className="w-10 h-10 bg-[#f5f5f5] rounded-full"><a href=""></a></div>
            <div className="w-10 h-10 bg-[#f5f5f5] rounded-full"><a href=""></a></div>

        </div>
        </div>

        <table className="w-[45%] leading-8 mb-2 border-collapse">
            <thead className="text-left">
                <tr>
                <th>PRODUCTS</th>
                <th>WEBSITE?</th>
                <th>CONTACT</th>
                </tr>
            </thead>
            <tbody>
                   <tr>
                <td><a href="#">Earphones</a></td>
                <td><a href="">Home</a></td>
                <td><a href="">+1-212-456-7890</a></td>
            </tr>          
              <tr>
                <td><a href="">Headphones</a></td>
                <td><a href="">Privacy Policy</a></td>
                <td><a href="">contact@example.com</a></td>
            </tr>            
            <tr>
                <td><a href="">Smartphones</a></td>
                <td><a href="">Become Plus Member</a></td>
                <td><a href="">794 Francisco, 94102</a></td>
            </tr>            
            <tr>
                <td><a href="">Laptops</a></td>
                <td><a href="">Create Your Store</a></td>
            </tr>
            </tbody>
        </table>
    </div>
    <p className="w-full border-t py-2">Copyright 2025 © gocart All Right Reserved.</p>

</section>
    )
}
export default Footer