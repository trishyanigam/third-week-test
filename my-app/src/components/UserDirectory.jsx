import useSearch from "../hooks/useSearch";
import SearchBar from "./SearchBar";
import UserList from "./UserList";
import "../styles/style1.css";

const UserDirectory = () => {
  const users = [
    { id: 1, name: "Trishya", email: "trishya@gmail.com" },
    { id: 2, name: "Tia", email: "tia@gmail.com" },
    { id: 3, name: "Manya", email: "manya@gmail.com" },
    { id: 4, name: "Neha", email: "neha@gmail.com" },
    { id: 5, name: "Rahul", email: "rahul@gmail.com" }
  ];

  const { query, setQuery, filteredData } = useSearch(users, "name");

  return (
    <div className="container">
      <h1>User Directory</h1>

      <SearchBar query={query} setQuery={setQuery} />

      <UserList users={filteredData} />
    </div>
  );
};

export default UserDirectory;
