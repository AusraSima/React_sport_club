import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import postData from "../services/post.js"

function NewMemberRegistration() {
    let navigate = useNavigate();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      firstName: "",
      lastName: "",
      age: "",
      membershipType: "",
      trainingGoal: "",
    },
    mode: "onBlur",
    reValidateMode: "onChange",
  });

  const submitHandler = async (formData) => {
    const postedMember = await postData(formData);

    if (postedMember) {
      navigate("/memberslist");
    }
    reset();
  };

  return (
    <div className="m-auto w-2/4 p-5">
      <form
        className="flex flex-col"
        onSubmit={handleSubmit(submitHandler)}
        noValidate
      >
        <h2 className="text-3xl  font-bold mb-5">
          Enter new member:
        </h2>
        <label htmlFor="firstName" className="text-xl underline font-bold p-2">
          First name
        </label>
        <input
          type="text"
          name="firstname"
          className="border p-4 w-full"
          {...register("firstName", {
            required: "First name is required",            
          })}
        />
        <div className="text-red-400">{errors.firstName?.message}</div>
        <label htmlFor="lastname" className="text-xl underline font-bold p-2">
          Last name
        </label>
        <input
          type="text"
          name="lastname"
          className="border p-4 w-full"
          {...register("lastName", {
            required: "Last name is required",
          })}
        />
        <div className="text-red-400">{errors.lastName?.message}</div>
        <label htmlFor="age" className="text-xl underline font-bold p-2">
          Age
        </label>
        <input
          type="number"
          name="age"
          className="border p-4 w-full"
          {...register("age", {
            required: "Age is required",
            valueAsNumber: true,
            min: { value: 0.01, message: "Age must be greater than 0" },
          })}
        />        
        <div className="text-red-400">{errors.age?.message}</div>
        <label htmlFor="price" className="text-xl underline font-bold p-2">
          Membership type
        </label>
        <select
          name="membershipType"
          id="membershipType"
          className="border p-4 w-full text-xl"
          {...register("membershipType", {
            required: "Please select a membership type, it is required",
          })}
        >
          <option value="">--- Select a membership type ---</option>
          <option value="basic">Basic</option>
          <option value="premium">Premium</option>
          <option value="vip">VIP</option>
        </select>
        <div className="text-red-400">{errors.membershipType?.message}</div>
        <label htmlFor="trainingGoal" className="text-xl underline font-bold p-2">
          Training goal
        </label>
        <input type="text" name="trainingGoal" className="border p-4 w-full" {...register("cover")}/>

        <input
          type="submit"
          value="Submit"
          className="p-3 text-2xl font-bold mt-4 w-40 bg-blue-300 rounded-xl"
        />
      </form>
    </div>
  );

}

export default NewMemberRegistration;