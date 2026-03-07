import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    farmerName: '',
    location: '',
    cropType: '',
    landSize: '',
    credential: '',
    password: '',
    language: 'English',
  });

  const handleChange = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div className="holo-shell flex min-h-screen items-center px-4 py-8 md:px-6">
      <div className="holo-panel mx-auto w-full max-w-6xl rounded-2xl p-6 md:p-8">
        <div className="mb-6 text-center md:mb-8">
          <p className="mb-2 text-base uppercase tracking-[0.28em] text-leaf-300">Agriculture Command Interface</p>
          <h1 className="text-3xl font-bold text-leaf-100 md:text-4xl">MeroKissan</h1>
          <p className="mt-2 text-leaf-200">AI-powered climate resilience and smart farm operations</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <form onSubmit={handleSubmit} className="holo-card" style={{ '--delay': '0.03s' }}>
            <h2 className="mb-4 text-xl font-semibold text-leaf-100">Pilot Login</h2>
            <div className="space-y-3">
              <input
                className="holo-input"
                placeholder="Phone or Email"
                value={form.credential}
                onChange={(e) => handleChange('credential', e.target.value)}
                required
              />
              <input
                type="password"
                className="holo-input"
                placeholder="Password"
                value={form.password}
                onChange={(e) => handleChange('password', e.target.value)}
                required
              />
              <select
                className="holo-input"
                value={form.language}
                onChange={(e) => handleChange('language', e.target.value)}
              >
                <option>English</option>
                <option>Nepali</option>
                <option>Hindi</option>
              </select>
              <button className="holo-button w-full">
                Login
              </button>
            </div>
            <p className="mt-3 text-base text-leaf-200">
              New user?{' '}
              <Link to="#" className="font-medium text-leaf-100 underline decoration-leaf-400 underline-offset-2">
                Register
              </Link>
            </p>
          </form>

          <div className="holo-card" style={{ '--delay': '0.08s' }}>
            <h2 className="mb-4 text-xl font-semibold text-leaf-100">Farmer Onboarding</h2>
            <div className="space-y-3">
              <input
                className="holo-input"
                placeholder="Farmer Name"
                value={form.farmerName}
                onChange={(e) => handleChange('farmerName', e.target.value)}
              />
              <input
                className="holo-input"
                placeholder="Location"
                value={form.location}
                onChange={(e) => handleChange('location', e.target.value)}
              />
              <input
                className="holo-input"
                placeholder="Crop Type"
                value={form.cropType}
                onChange={(e) => handleChange('cropType', e.target.value)}
              />
              <input
                className="holo-input"
                placeholder="Land Size (hectare)"
                value={form.landSize}
                onChange={(e) => handleChange('landSize', e.target.value)}
              />
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="holo-pill">Climate Feed</span>
              <span className="holo-pill">Market Sync</span>
              <span className="holo-pill">Irrigation AI</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
