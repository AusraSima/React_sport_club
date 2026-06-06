import axios from "axios";
import { getOne } from "./get";

const API_URL = import.meta.env.VITE_API_URL;

const deleData = async (id) => {
  const member = await getOne(id);

  const confirmed = window.confirm(
    `Are you sure want to delete member: ${member.firstName}`,
  );
  if (!confirmed) return;

  const response = await axios.delete(`${API_URL}/${id}`);
  return response.data;
};

export default deleData;