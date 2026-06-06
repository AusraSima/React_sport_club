import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import updateData from "../services/update.js";

const API_URL = import.meta.env.VITE_API_URL;

function EditMember({ member, setFormShow }) {
  const [error, setError] = useState("");
  const { id, title } = member;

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
  });

  useEffect(() => {
    reset(member);
  }, []);

  const formHandler = async (formData) => {
    try {
      await updateData(id, formData);
    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <div>
      {error && <p className="bg-red-400 p-2">(error)</p>}
      <h1 className="text-4xl mb-5 underline">Edit book {title}</h1>
      <form onSubmit={handleSubmit(formHandler)} noValidate>
        <label htmlFor="firstName" className="text-xl underline font-bold p-2">
          First name
        </label>
        <input
          type="text"
          name="firstname"
          className="border p-4 w-full"
          {...register("firstname", {
            required: "First name is required"
          })}
        />
        <div className="text-red-400">{errors.firstName?.message}</div>
        <label htmlFor="lastName" className="text-xl underline font-bold p-2">
          Last name
        </label>
        <input
          type="text"
          name="lastName"
          className="border p-4 w-full"
          {...register("lastName", {
            required: "Last name is required"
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
        <label htmlFor="membershipType" className="text-xl underline font-bold p-2">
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
        <input
          type="text"
          name="trainingGoal"
          className="border p-4 w-full"
          {...register("trainingGoal")}
        />
        <div className="flex justify-between mt-5">
          <button type="submit" className="bg-blue-400 w-40 text-2xl p-3">
            Update data
          </button>
          <button
            type="button"
            className="bg-green-300 w-40 text-2xl p-3"
            onClick={() => {
              setFormShow(false);
            }}
          >
            Close
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditMember;