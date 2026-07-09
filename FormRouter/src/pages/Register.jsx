import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

function Register() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate();

  const onSubmit = (data) => {
    console.log(data);

    localStorage.setItem("user", JSON.stringify(data));

    navigate("/success");
  };

  return (
    <div className="page">
      <h1>Registration Form</h1>

      <form onSubmit={handleSubmit(onSubmit)}>

        <input
          placeholder="Name"
          {...register("name", {
            required: "Name is required",
          })}
        />
        <p>{errors.name?.message}</p>

        <input
          placeholder="Email"
          {...register("email", {
            required: "Email is required",
          })}
        />
        <p>{errors.email?.message}</p>

        <input
          type="number"
          placeholder="Age"
          {...register("age", {
            required: "Age is required",
            min: 18,
          })}
        />
        <p>{errors.age?.message}</p>

        <button onClick={()=>alert('success')} type="submit">
          Submit
        </button>

      </form>
    </div>
  );
}

export default Register;