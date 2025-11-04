import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { signupUser } from "../app/features/user/userSlice";

const initialAddress = { street: "", city: "", state: "", zipCode: "", country: "" };

export default function Signup() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", phone: "", address: initialAddress });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith("address.")) {
      const key = name.split(".")[1];
      setForm((f) => ({ ...f, address: { ...f.address, [key]: value } }));
    } else {
      setForm((f) => ({ ...f, [name]: value }));
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await dispatch(signupUser(form)).unwrap();
      navigate("/", { replace: true });
    } catch (err) {
      setError(err.message || "Signup failed");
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
                <h1 style={{ margin: 0 }}>Create your Nestify account</h1>
              </div>
              <form onSubmit={onSubmit} style={{ marginTop: 16 }}>
                {error && <div style={{ color: "#b71c1c", marginBottom: 12 }}>{error}</div>}
                <div className="mb-3">
                  <label className="form-label">Full Name</label>
                  <input className="form-control" name="name" value={form.name} onChange={handleChange} required />
                </div>
                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input type="email" className="form-control" name="email" value={form.email} onChange={handleChange} required />
                </div>
                <div className="mb-3">
                  <label className="form-label">Password</label>
                  <input type="password" className="form-control" name="password" value={form.password} onChange={handleChange} required />
                </div>
                <div className="mb-3">
                  <label className="form-label">Phone</label>
                  <input className="form-control" name="phone" value={form.phone} onChange={handleChange} />
                </div>
                <div className="row">
                  <div className="col-md-12 mb-3">
                    <label className="form-label">Street</label>
                    <input className="form-control" name="address.street" value={form.address.street} onChange={handleChange} />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label">City</label>
                    <input className="form-control" name="address.city" value={form.address.city} onChange={handleChange} />
                  </div>
                  <div className="col-md-3 mb-3">
                    <label className="form-label">State</label>
                    <input className="form-control" name="address.state" value={form.address.state} onChange={handleChange} />
                  </div>
                  <div className="col-md-3 mb-3">
                    <label className="form-label">ZIP</label>
                    <input className="form-control" name="address.zipCode" value={form.address.zipCode} onChange={handleChange} />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Country</label>
                    <input className="form-control" name="address.country" value={form.address.country} onChange={handleChange} />
                  </div>
                </div>
                <button type="submit" className="btn btn-dark" disabled={loading}>
                  {loading ? "Creating account..." : "Create account"}
                </button>
              </form>
              <div
                style={{
                  marginTop: 16,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 12,
                  flexWrap: "wrap",
                }}
              >
                <span style={{ opacity: 0.8 }}>Already have an account?</span>
                <Link
                  to="/login"
                  className="btn btn-outline-dark"
                  style={{ borderRadius: 6, padding: "8px 16px" }}
                >
                  Sign in
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


