import { useParams, Link } from "react-router-dom";
import users from "../data/users";

const UserDetails = () => {
  const { id } = useParams();
  const user = users.find((u) => u.id === parseInt(id));

  if (!user) {
    return (
      <div className="text-center p-8">
        <h2 className="text-2xl font-semibold text-red-600 mb-4">User Not Found</h2>
        <Link to="/users" className="text-blue-600 underline">Back to Users</Link>
      </div>
    );
  }

  return (
    <section className="max-w-md mx-auto p-8 bg-white rounded-xl shadow-md mt-10">
      <h1 className="text-2xl font-bold mb-2 text-blue-700">{user.name}</h1>
      <p className="text-gray-600 mb-1">Role: {user.role}</p>
      <p className="text-gray-500 mb-6">Email: {user.email}</p>
      <Link
        to="/users"
        className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
      >
        Back to Users
      </Link>
    </section>
  );
};

export default UserDetails;
