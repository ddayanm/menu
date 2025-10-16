import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { API } from "../constant/Api";


export const useReadOneproduct = (id) => {
    return useQuery({
    queryKey: ["read-one", id],
    queryFn: async () => {
      const { data } = await axios.get(`${API}/${id}`);
      return data;
    },
    enabled: !!id,
  });
};

export default useReadOneproduct;