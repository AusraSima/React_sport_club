import { Link } from "react-router";

function MembersList({ members }) {
  return (
    <>
      <div className="flex justify-around mt-20"></div>
      <div className="max-w-6xl mx-auto pb-10">
        <h1 className="text-5xl text-blue-400 font-semibold underline  text-center mt-5 mb-5">
          List of members:
        </h1>
        <p className=" text-xl underline mb-5">Click on the name for more details</p>
        <div className="flex flex-wrap justify-center gap-12">
          {members?.map((member) => (
            <Link
              key={member.id}
              to={`/memberpage/${member.id}`}
              className="flex flex-col group items-center w-48 border rounded-xl bg-yellow-200"
            >
              <h2 className="underline p-3">
                {member.lastName} {member.firstName}
              </h2>
              <p>{member.membershipType}</p>
              <button type="button" className="bg-blue-200 text-sm m-4 p-3  rounded-md">Details</button>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}

export default MembersList;
