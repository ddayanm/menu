import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { API } from "../constant/Api";
 
interface IProducts {
  data: IProduct;
}
interface IProduct {
  name: string;
  image: string;
  price: number;
  _id: number;
}

export const useCreateProduct = () => {
    return useMutation({
        mutationKey: ["create-todo"],
        mutationFn: async (body: IProduct) =>{
            const response = await axios.post<IProducts>(API, body)
            return response.data
        }
    })
};

export default useCreateProduct;