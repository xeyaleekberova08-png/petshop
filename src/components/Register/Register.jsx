import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../../supabase/supabaseClient";
import './register.css'
import { FaEye, FaRegEyeSlash } from "react-icons/fa";
const Register = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);
    const { error: signUpError } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: name } },
    });

    setLoading(false);

    if (signUpError) {
      setError(signUpError.message);
    } else {
      navigate("/login");
    }
  };
  return (
    <div className="register-page">
      <div
        className="register-image"
        style={{
          backgroundImage: `url(${"https://nov-pawzy.myshopify.com/cdn/shop/files/img-5-7.jpg?v=1759743289&width=900"})`,
        }}
      >
        <div className="register-quote">
          <p>"Everything your pet needs, all in one place."</p>
          <span>PetShop</span>
        </div>
      </div>

      <div className="register-form-side">
        <div className="register-box">
          <h2 className="register-title">Create an account</h2>
          <p className="register-subtitle">
            Join PetShop and find the best for your furry friend.
          </p>

          <form onSubmit={handleSubmit}>
            <label className="form-label">Full Name</label>
            <input
              type="text"
              className="form-control mb-3"
              placeholder="Your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <label className="form-label">Email</label>
            <input
              className="form-control mb-3"
              type="email"
              value={email}
              placeholder="email@example.com"
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label className="form-label">Password</label>
            <div className="password-wrapper mb-3">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="form-control"
                placeholder="At least 6 characters"
                minLength={6}
                required
              />
              <button
                className="toggle-btn"
                type="button"
                onClick={(e) => setShowPassword(!showPassword)}
              >
                {!showPassword ? <FaEye /> : <FaRegEyeSlash />}
              </button>
            </div>

            <label className="form-label">Confirm Password</label>
            <input
              type={showPassword ? "text" : "password"}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="form-control mb-3"
              placeholder="Confirm your password"
              required
            />

            {error && <div className="alert alert-danger">{error}</div>}

            <button className="btn register-btn w-100" type="submit" disabled={loading}>
              {loading ? "Please wait..." : "Sign Up"}
            </button>
          </form>
          <p className="text-center mt-3 mb-0">
            Already have an account? <Link to="/login">Log in</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;