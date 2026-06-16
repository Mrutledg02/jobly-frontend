import { useContext } from "react";
import UserContext from "./UserContext";

function JobCard({ job }) {
  const { hasAppliedToJob, applyToJob } = useContext(UserContext);

  const applied = hasAppliedToJob(job.id);

  async function handleApply() {
    await applyToJob(job.id);
  }

  return (
    <div className="JobCard">
      <h3>{job.title}</h3>
      {job.companyName && <p>{job.companyName}</p>}
      <p>Salary: {job.salary}</p>
      <p>Equity: {job.equity}</p>

      <button onClick={handleApply} disabled={applied}>
        {applied ? "Applied" : "Apply"}
      </button>
    </div>
  );
}

export default JobCard;