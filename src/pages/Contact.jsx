import { useState } from "react";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const submitForm = (e) => {
    e.preventDefault();
    setName("");
    setEmail("");
  };

  return (
    <>
      <div className="container mt-5">
        <h2 className="text-center fw-bold">Contact Us</h2>

        <form className="col-md-6 mx-auto mt-4" onSubmit={submitForm}>
          <input
            className="form-control mb-3"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            className="form-control mb-3"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <button className="btn btn-primary w-100">
            Submit
          </button>
        </form>
      </div>

      {/* Footer */}
      <footer className="bg-dark text-white text-center p-3 mt-5">
        © 2026 React Bootstrap Project
      </footer>
    </>
  );
}

export default Contact;