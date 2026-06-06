import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { getOne } from "../services/get.js";
import deleData from "../services/delete.js"
import EditMember from "./EditMember.jsx";

function Member() {
  const [member, setMember] = useState(null);
  const [formShow, setFormShow] = useState(false);
  const { id } = useParams();

  const getMemberDetails = async (id) => {
    const member = await getOne(id);
    setMember(member);
  };

  useEffect(() => {
    const getMember = async () => await getMemberDetails(id);
    getMember();
  }, [id]);

  if (!member) return;

  return (
    <div className="flex gap-30 justify-center">
      <div
        key={member.id}
        className="flex
       flex-col justify-center items-center mt-10"
      >
        <div className="flex">
         
          <div className="ml-20 ">
            <p className="text-4xl m-5">{member.firstName}</p>
            <p className="text-3xl m-5">{member.lastName}</p>
            <p className="ml-5 text-xl">Age: {member.age} years</p>
            <p className="ml-5 mt-5 text-xl">Membership type: {member.membershipType}</p>
            <p className="ml-5 mt-5 text-xl">{member.trainingGoal}</p>            

              <button
                className="w-40 bg-blue-300 p-3 text-xl m-5"
                onClick={() => {
                  setFormShow((prev) => !prev);
                }}
              >
                Edit member's data
              </button>

              <button
                className="w-40 bg-red-500 p-3 text-xl m-5"
                onClick={() => {
                  deleData(member.id);
                }}
              >
                Delete member
              </button>
            
          </div>
        </div>
      </div>
      {formShow && <EditMember member={member} setFormShow={setFormShow} />}
    </div>
  );
}

export default Member;
