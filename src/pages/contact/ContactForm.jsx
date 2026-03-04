import { useState } from "react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    your_name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Form Submitted:", formData);

    alert("Thanks for your message!");

    setFormData({
      your_name: "",
      email: "",
      message: ""
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <section>
        <label>
          Your Name:
          <input
            type="text"
            name="your_name"
            required
            placeholder="First and last name"
            value={formData.your_name}
            onChange={handleChange}
            className="form-control"
          />
        </label>
      </section>

      <section>
        <label>
          Email:
          <input
            type="email"
            name="email"
            required
            placeholder="sample@gmail.com"
            value={formData.email}
            onChange={handleChange}
            className="form-control"
          />
        </label>
      </section>

      <section>
        <label>
          Message:
          <textarea
            name="message"
            cols="60"
            rows="10"
            placeholder="Please write your message here..."
            value={formData.message}
            onChange={handleChange}
            className="form-control"
          />
        </label>
      </section>

      <button type="submit" className="btn btn-primary mt-3">
        Submit
      </button>
    </form>
  );
}
