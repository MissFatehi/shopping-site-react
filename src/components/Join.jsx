const Join = ()=>{

    return(
    <section className="w-1/2 flex flex-col justify-around items-center gap-5 text-center py-20">
    <h2 className="font-bold text-xl">Join Newsletter</h2>
    <p>Subscribe to get exclusive deals, new arrivals, and insider updates delivered straight to your inbox every week.</p>
   <div className="w-full flex justify-between bg-[#f9f3f4] py-2 px-4 rounded-4xl">
    <input type="text" placeholder="Enter Your Email Address" className="w-[80%] outline-0" />
    <button className="bg-[#23b144] px-3 py-1.5 rounded-3xl text-white">Get Updates</button>
   </div>
    </section>

    )
}
export default Join