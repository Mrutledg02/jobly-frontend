import { useEffect, useState } from "react";
import JoblyApi from "./api";
import JobCard from "./JobCard";
import SearchForm from "./SearchForm";

function JobList() {
  const [jobs, setJobs] = useState(null);

  async function getJobs(title) {
    const jobs = await JoblyApi.getJobs(title);
    setJobs(jobs);
  }

  useEffect(function loadJobs() {
    getJobs();
  }, []);

  if (!jobs) return <p>Loading...</p>;

  return (
    <div className="JobList">
      <SearchForm search={getJobs} />

      {jobs.length
        ? jobs.map(job => (
            <JobCard key={job.id} job={job} />
          ))
        : <p>No jobs found.</p>}
    </div>
  );
}

export default JobList;