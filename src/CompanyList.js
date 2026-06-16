import { useEffect, useState } from "react";
import JoblyApi from "./api";
import CompanyCard from "./CompanyCard";
import SearchForm from "./SearchForm";

function CompanyList() {
  const [companies, setCompanies] = useState(null);

  async function getCompanies(name) {
    const companies = await JoblyApi.getCompanies(name);
    setCompanies(companies);
  }

  useEffect(function loadCompanies() {
    getCompanies();
  }, []);

  if (!companies) return <p>Loading...</p>;

  return (
    <div className="CompanyList">
      <SearchForm search={getCompanies} />

      {companies.length
        ? companies.map(company => (
            <CompanyCard key={company.handle} company={company} />
          ))
        : <p>No companies found.</p>}
    </div>
  );
}

export default CompanyList;