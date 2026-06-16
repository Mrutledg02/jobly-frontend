import { Navigate } from "react-router-dom";
import { useContext } from "react";
import UserContext from "./UserContext";

function PrivateRoute({ children }) {
  const { currentUser } = useContext(UserContext);

  if (!currentUser) {
    return <Navigate to="/" />;
  }

  return children;
}

export default PrivateRoute;