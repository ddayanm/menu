import { useMutation, useQueryClient } from "@tanstack/react-query";
import { API } from "../constant/Api";
import axios from "axios";


export const useEditProduct = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["edit"],
    mutationFn: async ({ id, data }) => {
      const response = await axios.put(`${API}/${id}`, data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
  });
};

export default useEditProduct;
