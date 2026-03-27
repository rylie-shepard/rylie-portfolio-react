import { useState } from "react";

export default function RegisterForm() {
  const [formData, setFormData] = useState({
    user_name: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      console.log(('form data'), formData);

      const response = await fetch('http://localhost:5000/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        alert(data.message);
        setFormData({
          user_name: "",
          email: "",
          password: ""
        });
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('An error occurred');
    }
  };

  return (
    <form onSubmit={handleSubmit}>

      <section>
        <label>
          Name:
          <input
            type="text"
            name="user_name"
            required
            placeholder="Enter your name"
            value={formData.user_name}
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
          Password:
          <input
            type="password"
            name="password"
            required
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
            className="form-control"
          />
        </label>
      </section>

      <button type="submit" className="btn btn-login mt-3">
        Submit
      </button>
    </form>
  );
}
