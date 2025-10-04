import { useState } from "react";
export default function EducationInfo() {
  const [school, setSchool] = useState({
    name: "",
    field: "",
    start: "",
    end: "",
    degree: "",
  });
  const [isEditting, setIsEditting] = useState(true);
  const [message, settMessage] = useState("");

  const updateSchoolInfo = (e) => {
    setSchool((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const toggleEdit = () => {
    setIsEditting(!isEditting);
  };

  const updateForm = (e) => {
    e.preventDefault();
    if (
      !school.name ||
      !school.field ||
      !school.start ||
      !school.end ||
      !school.degree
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
          <h1>Education Info</h1>
          <label htmlFor="school-name">
            <input
              type="text"
              name="name"
              value={school.name}
              id="school-name"
              placeholder="School Name"
              onChange={updateSchoolInfo}
              required
            />
          </label>

          <label htmlFor="field">
            <input
              type="text"
              name="field"
              value={school.field}
              id="field"
              placeholder="field of study"
              onChange={updateSchoolInfo}
              required
            />
          </label>

          <label htmlFor="degree">
            <input
              type="text"
              name="degree"
              value={school.degree}
              id="degree"
              placeholder="Degree"
              onChange={updateSchoolInfo}
              required
            />
          </label>

          <label htmlFor="start">
            Start Date:
            <input
              type="date"
              name="start"
              value={school.start}
              id="start"
              onChange={updateSchoolInfo}
              required
            />
          </label>

          <label htmlFor="end">
            End Date:
            <input
              type="date"
              name="end"
              value={school.end}
              id="end"
              onChange={updateSchoolInfo}
              required
            />
          </label>
          <button type="submit">submit</button>
          <p className="error">{message}</p>
        </form>
      ) : (
        <div className="show-info">
          <p>School: {school.name}</p>
          <p>Field: {school.field}</p>
          <p>Dgree: {school.degree}</p>
          <p>Start Date: {school.start}</p>
          <p>End Date: {school.end}</p>
          <button onClick={toggleEdit}>Edit</button>
        </div>
      )}
    </section>
  );
}
