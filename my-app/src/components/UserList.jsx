const UserList = ({ users }) => {
  return (
    <div>
      <h3>Showing {users.length} users</h3>

      {users.map(user => (
        <div key={user.id} className="user-card">
          <p><b>{user.name}</b></p>
          <p>{user.email}</p>
        </div>
      ))}
    </div>
  );
};

export default UserList;
