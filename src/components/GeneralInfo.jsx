import { useState } from "react";
export default function GeneralInfo() {
  const [user, setUser] = useState({ name: "", email: "", phone: "" });
  const [isEditting, setIsEditting] = useState(true);
  const [message, settMessage] = useState("");

  const userInput = (e) => {
    setUser((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const editForm = () => {
    setIsEditting(!isEditting);
  };

  const submitForm = (e) => {
    e.preventDefault();
    if (!user.name || !user.email || !user.phone) {
      settMessage("please fill all fields before submitting");
    } else {
      editForm();
    }
  };

  return (
    <section className="user-input">
      {isEditting ? (
        <form id="form" onSubmit={submitForm}>
          <h1>General Info</h1>
          <label htmlFor="name">
            <input
              type="text"
              name="name"
              value={user.name}
              id="name"
              placeholder="Name"
              onChange={userInput}
              required
            />
          </label>

          <label htmlFor="email">
            <input
              type="email"
              name="email"
              value={user.email}
              id="email"
              placeholder="Email"
              onChange={userInput}
              required
            />
          </label>

          <label htmlFor="phone">
            <input
              type="tel"
              name="phone"
              value={user.phone}
              id="phone"
              placeholder="phone"
              onChange={userInput}
              required
            />
          </label>
          <button type="submit">submit</button>
          <p className="error">{message}</p>
        </form>
      ) : (
        <div className="show-info">
          <p>{user.name}</p>
          <p>{user.email}</p>
          <p>{user.phone}</p>
          <button onClick={editForm}>Edit</button>
        </div>
      )}
    </section>
  );
}
