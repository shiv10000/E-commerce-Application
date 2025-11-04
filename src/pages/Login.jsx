import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from "../app/features/user/userSlice";

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await dispatch(loginUser(form)).unwrap();
      navigate("/", { replace: true });
    } catch (err) {
      setError(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section style={{ background: "#f6f9fc" }}>
      <div className="container">
        <div className="row" style={{ justifyContent: "center" }}>
          <div className="col-md-8 col-lg-6">
            <div style={{ background: "#fff", padding: 24, borderRadius: 8, boxShadow: "0 4px 24px rgba(0,0,0,0.08)" }}>
              <div className="heading">
                <h1 style={{ margin: 0 }}>Sign in to Nestify</h1>
              </div>
              <form onSubmit={onSubmit} style={{ marginTop: 16 }}>
                {error && <div style={{ color: "#b71c1c", marginBottom: 12 }}>{error}</div>}
                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input type="email" className="form-control" name="email" value={form.email} onChange={handleChange} required />
                </div>
                <div className="mb-3">
                  <label className="form-label">Password</label>
                  <input type="password" className="form-control" name="password" value={form.password} onChange={handleChange} required />
                </div>
                <button type="submit" className="btn btn-dark" disabled={loading}>
                  {loading ? "Signing in..." : "Sign in"}
                </button>
              </form>
              <div style={{ marginTop: 16 }}>
                <span>New to Nestify? </span>
                <Link to="/signup">Create your account</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


