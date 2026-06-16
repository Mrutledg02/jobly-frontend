import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./Home";
import CompanyList from "./CompanyList";
import CompanyDetail from "./CompanyDetail";
import JobList from "./JobList";
import LoginForm from "./LoginForm";
import SignupForm from "./SignupForm";
import ProfileForm from "./ProfileForm";
import PrivateRoute from "./PrivateRoute";

function RoutesList({ login, signup, updateProfile }) {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/companies" element={
            <PrivateRoute>
                <CompanyList />
            </PrivateRoute>
        } />
      <Route path="/companies/:handle" element={
            <PrivateRoute>
                <CompanyDetail />
            </PrivateRoute>
        } />
      <Route path="/jobs" element={
            <PrivateRoute>
                <JobList />
            </PrivateRoute>
        } />
      <Route path="/login" element={<LoginForm login={login} />} />
      <Route path="/signup" element={<SignupForm signup={signup} />} />
      <Route path="/profile" element={
            <PrivateRoute>
                <ProfileForm updateProfile={updateProfile} />
            </PrivateRoute>
        } />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default RoutesList;