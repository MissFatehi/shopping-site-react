  const BASE_URL = "https://api.escuelajs.co/api/v1";

 export const getProducts = async () => {
      try {
        const response = await fetch(`${BASE_URL}/products?categoryId=14`);
        const result = await response.json();
        return result // ۳. با تغییر state، جدول به صورت خودکار رندر می‌شود
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

   
 export const getProduct = async (id) => {
      try {
        const response = await fetch(`${BASE_URL}/products/${id}`);
        const result = await response.json();
        return result // ۳. با تغییر state، جدول به صورت خودکار رندر می‌شود
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
