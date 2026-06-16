import { Link } from "react-router-dom";

function CompanyCard({ company }) {
  return (
    <Link className="CompanyCard" to={`/companies/${company.handle}`}>
      <h3>{company.name}</h3>
      <p>{company.description}</p>
    </Link>
  );
}

export default CompanyCard;