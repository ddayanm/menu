import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { API } from "../constant/Api";


export const useReadProduct = () => {
  return useQuery({
    queryKey: ["products"],
    queryFn: async ()=>{
        const {data} = await axios(API)
        return data.data
    }
  })
};

export default useReadProduct;
