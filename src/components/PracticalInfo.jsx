import { useState } from "react";
export default function PracticalInfo() {
  const [company, setCompany] = useState({
    name: "",
    position: "",
    responsibility: "",
    start: "",
    end: "",
  });
  const [isEditting, setIsEditting] = useState(true);
  const [message, settMessage] = useState("");

  const updateCompanyInfo = (e) => {
    setCompany((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const toggleEdit = () => setIsEditting(!isEditting);

  const updateForm = (e) => {
    e.preventDefault();
    if (
      !company.name.trim() ||
      !company.position.trim() ||
      !company.responsibility.trim() ||
      !company.start.trim() ||
      !company.end.trim()
    ) {
      settMessage("please fill all fields before submitting");
    } else {
      toggleEdit();
    }
  };

  return (
    <section className="user-input">
      {isEditting ? (
        <form id="form" onSubmit={updateForm}>
          <h1>Personal Info</h1>
          <label htmlFor="name">
            <input
              type="text"
              name="name"
              placeholder="Company"
              id="name"
              value={company.name}
              onChange={updateCompanyInfo}
              required
            />
          </label>

          <label htmlFor="position">
            <input
              type="text"
              name="position"
              value={company.position}
              onChange={updateCompanyInfo}
              id="position"
              placeholder="Position"
              required
            />
          </label>

          <label htmlFor="responsibility">
            <input
              type="text"
              name="responsibility"
              value={company.responsibility}
              onChange={updateCompanyInfo}
              id="responsibility"
              placeholder="Role"
              required
            />
          </label>

          <label htmlFor="start">
            Start Date:
            <input
              type="date"
              name="start"
              value={company.start}
              onChange={updateCompanyInfo}
              id="start"
              required
            />
          </label>

          <label htmlFor="end">
            End Date:
            <input
              type="date"
              name="end"
              value={company.end}
              onChange={updateCompanyInfo}
              id="end"
              required
            />
          </label>
          <button type="submit">submit</button>
          <p className="error">{message}</p>
        </form>
      ) : (
        <div className="show-info">
          <p>Company: {company.name}</p>
          <p>Position: {company.position}</p>
          <p>Role: {company.responsibility}</p>
          <p>Start Date: {company.duration}</p>
          <p>End Date: {company.end}</p>
          <button onClick={toggleEdit}>Edit</button>
        </div>
      )}
    </section>
  );
}
