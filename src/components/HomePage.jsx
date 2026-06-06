import { Link } from "react-router";

function HomePage() {
  return (
    <div className="home m-auto">
      <h1 className="homeHeading text-blue-300 text-6xl font-bold underline mt-20">Welcome to our club</h1>
      <p className="home text-3xl mt-10 mb-5">Our sport club is for everyone!</p>
      <img
        src="../images/image.png"
        className="picture w-2/4 m-auto pb-5"
        alt="picture"
      />
      <Link to={"/registration"} className="bg-blue-300 m-4 p-3 rounded-xl">
        Register new member
      </Link>
    </div>
  );
}

export default HomePage;
