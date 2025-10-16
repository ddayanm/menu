import { useForm } from "react-hook-form";
import scss from "./edit.module.scss";
import useEditProduct from "../../../hooks/useEditProduct";
import { useNavigate, useParams } from "react-router-dom";
import useReadOneproduct from "../../../hooks/useReadOneproduct";
import { useEffect } from "react";

const Edit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: products, isLoading } = useReadOneproduct(id);
  const { register, handleSubmit, reset } = useForm();
  const { mutate: edit, isPending } = useEditProduct();

  useEffect(() => {
    if (products) {
      reset({
        name: products.name,
        image: products.image,
        price: products.price,
      });
    }
  }, [products, reset]);

  if (isLoading) return <h1>Loading...</h1>;
  const onSubmit = (data) => {
    edit({ id: products._id, data }, { onSuccess: () => navigate("/") });
  };
  return (
    <div className={scss.container}>
      <div className="container">
        <div className={scss.create}>
          <h1>EDIT PRODUCT</h1>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className={scss.createCon}>
          <input {...register("image")} type="text" placeholder="choose file" />
          <input {...register("name")} type="text" placeholder="food name" />
          <input
            {...register("price", {
              valueAsNumber: true,
            })}
            type="text"
            placeholder="price"
          />
          <div className={scss.btn}>
            <button type="submit">{isPending ? "editing..." : "edit"}</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Edit;
