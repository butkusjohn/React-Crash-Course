import { useEffect } from "react";
import { useParams } from "react-router-dom";

function Users() {
  const { username } = useParams();

  useEffect(() => {
    // Placeholder effect
  }, [username]);

  return <h1>Users</h1>;
}

export default Users;
