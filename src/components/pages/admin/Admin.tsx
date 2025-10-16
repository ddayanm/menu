import { useForm } from "react-hook-form";
import scss from "./admin.module.scss";
import useCreateProduct from "../../../hooks/useCreateProduct";
interface IData {
  name: string;
  image: string;
  price: number;
}

const Admin = () => {
  const { register, handleSubmit, reset } = useForm<IData>();
  const { mutate: createTodo, isPending } = useCreateProduct();
  const onSubmit = (data: IData) => {
    createTodo(data);
    reset();
  };
  return (
    <div className={scss.container}>
      <div className="container">
        <div className={scss.create}>
          <h1>CREATE PRODUCT</h1>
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
            <button type="submit">{isPending ? "creating" : "create"}</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Admin;
