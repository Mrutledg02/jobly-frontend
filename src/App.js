import { BrowserRouter } from "react-router-dom";
import { useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";
import "./App.css";

import JoblyApi from "./api";
import NavBar from "./NavBar";
import RoutesList from "./RoutesList";
import UserContext from "./UserContext";
import useLocalStorage from "./useLocalStorage";

function App() {
  const [token, setToken] = useLocalStorage("jobly-token");
  const [currentUser, setCurrentUser] = useState(null);
  const [infoLoaded, setInfoLoaded] = useState(false);

  useEffect(
    function loadUserInfo() {
      async function getCurrentUser() {
        if (token) {
          try {
            JoblyApi.token = token;
            const { username } = jwtDecode(token);
            const user = await JoblyApi.getCurrentUser(username);
            setCurrentUser(user);
          } catch (err) {
            console.error("App loadUserInfo error:", err);
            setCurrentUser(null);
          }
        }

        setInfoLoaded(true);
      }

      setInfoLoaded(false);
      getCurrentUser();
    },
    [token]
  );

    function hasAppliedToJob(id) {
      return currentUser?.applications?.includes(id) || false;
    }

  async function login(loginData) {
    try {
      const token = await JoblyApi.login(loginData);
      setToken(token);
      return { success: true };
    } catch (errors) {
      return { success: false, errors };
    }
  }

  async function signup(signupData) {
    try {
      const token = await JoblyApi.signup(signupData);
      setToken(token);
      return { success: true };
    } catch (errors) {
      return { success: false, errors };
    }
  }

  async function updateProfile(username, data) {
    try {
      const updatedUser = await JoblyApi.saveProfile(username, data);

      setCurrentUser(currUser => ({
        ...currUser,
        ...updatedUser,
        applications: currUser.applications
      }));

      return { success: true };
    } catch (errors) {
      return { success: false, errors };
    }
  }

  async function applyToJob(id) {
    if (hasAppliedToJob(id)) return;

    await JoblyApi.applyToJob(currentUser.username, id);

    setCurrentUser(user => ({
      ...user,
      applications: [...user.applications, id]
    }));
  }

  function logout() {
    setCurrentUser(null);
    setToken(null);
    JoblyApi.token = null;
  }

  if (!infoLoaded) return <p>Loading...</p>;

  return (
    <div className="App">
      <BrowserRouter>
        <UserContext.Provider value={{ currentUser, hasAppliedToJob, applyToJob }}>
          <NavBar logout={logout} />
          <RoutesList login={login} signup={signup} updateProfile={updateProfile} />
        </UserContext.Provider>
      </BrowserRouter>
    </div>
  );
}

export default App;