const AnimatedBar = ()=>{

const words = [
  "Mouse",
  "Decoration",
  "Desktop",
  "Keyboard",
  "Laptop",
  "Monitor",
  "Headphones",
  "Speaker",
  "Gaming",
  "Office",
  "Chair",
  "Camera",
  "Tablet",
  "Phone",
  "Watch",
  "Printer",
  "Router",
  "SSD",
  "USB",
  "Microphone",
  "Lighting",
  "Accessories",
  "Electronics",
  "Smart Home",
];

    return(
        <section className="btn-move flex justify-center gap-5 overflow-hidden">
            {words.map((word,index)=>{
                <button key={word} className=" text-[14px] text-gray-700 bg-[#eae8ed] hover:bg-[#88909e] hover:text-white rounded-md px-4">{word}</button>
            }
            )}
        </section>
    )
}
export default AnimatedBar