import { RiDeleteBin6Line } from "react-icons/ri";
import { useCartStore } from "../store/cartStore";

const Cart = () => {

  const {cart,
    addToCart,
    increaseQuantity,
    decreaseQuantity,
    removeItem,
  } = useCartStore();

  let totalPrice = cart.reduce(
    (total,item)=>
      total + item.price*item.quantity,0
    
  )

    if (cart.length === 0) {
    return (
      <div className="w-full flex flex-col items-center justify-center p-20 gap-5">
        <h2 className="text-3xl font-bold text-gray-400">Your Cart Is Empty</h2>
        <a href="/" className="text-blue-500 underline">Go Shopping</a>
      </div>
    );
  }

  return (
    <>
      {/* <div>Your Cart Is Empty</div> */}

      <div className="w-full flex justify-between p-10">
        <section className="w-[70%] flex flex-col gap-5">
          <h2 className="font-bold text-3xl">My Cart</h2>
          <p className="text-[16px]">
            items in your cart &nbsp; &nbsp; &nbsp;
            <span className="text-green-600">
              <a href="">Add more</a>
            </span>
          </p>
          <div>
              <table className="w-full table-fixed caption-top">
              <tr className="w-full text-left">
                <th className="w-1/2">Product</th>
                <th className="w-1/6">Quantity</th>
                <th className="w-1/6">Total Price</th>
                <th className="w-1/6">Remove</th>
              </tr>
              <tbody>
                
            {cart.map((item,index)=>{
             return(
              <tr key={item.id || index} className="w-full text-center py-2">
                <td className="w-1/2 text-center py-2">
                  <div className="flex gap-5">
                   <img src={item.images[0]} alt="product" className="w-20 h-20" />
                  <p className="flex flex-col">
                    <span>{item.title}</span>
                    <span>${item.price}</span>
                  </p>
                  </div>
                  
                </td>
                <td className="w-1/6 text-center" >
                  <div className="w-fit border p-2 flex justify-center gap-5 ">
                  <button onClick={()=> decreaseQuantity(item.id)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={()=> increaseQuantity(item.id)}>+</button>
                  </div>
                </td>
                <td className="price w-1/6 text-center">${(item.quantity*item.price).toFixed(2)}</td>
                <td className="remove w-1/6 ">
                  <button onClick={()=> removeItem(item.id)}><RiDeleteBin6Line className="text-red-700" /></button>
                </td>
              </tr>)})}
              </tbody>
            </table> 
          </div>
        </section>

        <section className="w-[30%] h-100 p-5 border border-gray-500 bg-[#f3f1f2]">
            <h2 className="font-bold">Payment Summary</h2>
            <form action="" className=" flex flex-col gap-10">
                <div>
                  <label htmlFor="paymentMethod">Payment Method</label>
                <radiobutton/>
                </div>
                
                <div>
                    <label htmlFor="address">Address</label>
                    <select name="address" id="">
                        <option value="John Doe, New York, NY, 10001">John Doe, New York, NY, 10001</option>
                    </select>
                </div>

                <div>
                    <p>
                        <span>Subtotal:</span>
                        <span className="subTotal">{totalPrice}</span>
                    </p>
                    <p>
                        <span>Shipping:</span>
                        <span>Free</span>
                    </p>
                    <div className="flex justify-between">
                        <input type="text" placeholder="Enter Coupon" />
                        <button className="bg-[#314158] text-white">Apply</button>
                    </div>
                </div>

                <div>
                    <p>
                        <span>Total:</span>
                        <span className="totalPrice">{totalPrice}</span>
                    </p>
                    <button className="w-full bg-[#314158] text-white">Place Order</button>
                </div>

            </form>
        </section>
      </div>
    </>
)
};
export default Cart;
