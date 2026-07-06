import { RiDeleteBin6Line } from "react-icons/ri";

const Cart = () => {

  return (
    <>
      <div>Your Cart Is Empty</div>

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
            <table className="w-full table-fixed caption-top ">
              <tr className="">
                <th>Product</th>
                <th>Quantity</th>
                <th>Total Price</th>
                <th>Remove</th>
              </tr>
              <tr className="w-full">
                <td className="flex">
                  <img src="" alt="" />
                  <p className="flex flex-col">
                    <span></span>
                    <span></span>
                    <span></span>
                  </p>
                </td>
                <td className="w-fit border p-2 flex justify-center gap-5 ">
                  <button>-</button>
                  <span>1</span>
                  <button>+</button>
                </td>
                <td className="price"></td>
                <td className="remove">
                  <RiDeleteBin6Line className="text-red-700" />
                </td>
              </tr>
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
                        <span className="subTotal"></span>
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
                        <span className="totalPrice"></span>
                    </p>
                    <button className="w-full bg-[#314158] text-white">Place Order</button>
                </div>

            </form>
        </section>
      </div>
    </>
  );
};
export default Cart;
