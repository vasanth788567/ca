import { Link } from "react-router-dom";
import users from "../data/users";

const Users = () => (
  <section className="max-w-5xl mx-auto p-8">
    <h1 className="text-3xl font-semibold text-blue-700 mb-6 text-center">Meet Our Team</h1>

    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {users.map((user) => (
        <div
          key={user.id}
          className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition"
        >
          <h2 className="text-xl font-semibold mb-1">{user.name}</h2>
          <p className="text-gray-600">{user.role}</p>
          <p className="text-gray-500 text-sm mb-4">{user.email}</p>
          <Link
            to={`/users/${user.id}`}
            className="inline-block bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
          >
            View Profile
          </Link>
        </div>
      ))}
    </div>
  </section>
);

export default Users;
