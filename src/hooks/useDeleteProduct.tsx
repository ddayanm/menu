import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { API } from "../constant/Api";

export const useDeleteProduct = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["deleteProduct"],
    mutationFn: async (id) => {
      await axios.delete(`${API}/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["products"],
      });
    },
  });
};

export default useDeleteProduct;
