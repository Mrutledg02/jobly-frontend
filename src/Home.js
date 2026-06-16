import { useContext } from "react";
import UserContext from "./UserContext";

function Home() {
  const { currentUser } = useContext(UserContext);

  return (
    <div className="Home">
        <div className="Home-content">
            <h1>Jobly</h1>
            <p>All the jobs in one, convenient place.</p>

            {currentUser
            ? <h2>Welcome back, {currentUser.firstName}!</h2>
            : <h2>Please log in or sign up.</h2>}
        </div>
    </div>
  );
}

export default Home;