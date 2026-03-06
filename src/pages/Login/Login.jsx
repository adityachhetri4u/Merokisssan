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
    <div className="min-h-screen bg-gradient-to-b from-leaf-100 to-earth-100 px-4 py-8">
      <div className="mx-auto max-w-5xl rounded-2xl bg-white p-6 shadow-lg md:p-8">
        <div className="mb-6 text-center">
          <h1 className="text-3xl font-bold text-leaf-800">MeroKissan</h1>
          <p className="text-slate-600">AI-powered Climate-Resilient Agriculture Platform</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <form onSubmit={handleSubmit} className="rounded-xl border border-leaf-100 p-4">
            <h2 className="mb-4 text-xl font-semibold text-leaf-800">Login</h2>
            <div className="space-y-3">
              <input
                className="w-full rounded-lg border border-slate-200 p-2"
                placeholder="Phone or Email"
                value={form.credential}
                onChange={(e) => handleChange('credential', e.target.value)}
                required
              />
              <input
                type="password"
                className="w-full rounded-lg border border-slate-200 p-2"
                placeholder="Password"
                value={form.password}
                onChange={(e) => handleChange('password', e.target.value)}
                required
              />
              <select
                className="w-full rounded-lg border border-slate-200 p-2"
                value={form.language}
                onChange={(e) => handleChange('language', e.target.value)}
              >
                <option>English</option>
                <option>Nepali</option>
                <option>Hindi</option>
              </select>
              <button className="w-full rounded-lg bg-leaf-600 px-3 py-2 font-semibold text-white hover:bg-leaf-700">
                Login
              </button>
            </div>
            <p className="mt-3 text-sm text-slate-600">
              New user?{' '}
              <Link to="#" className="font-medium text-leaf-700">
                Register
              </Link>
            </p>
          </form>

          <div className="rounded-xl border border-leaf-100 p-4">
            <h2 className="mb-4 text-xl font-semibold text-leaf-800">Farmer Onboarding</h2>
            <div className="space-y-3">
              <input
                className="w-full rounded-lg border border-slate-200 p-2"
                placeholder="Farmer Name"
                value={form.farmerName}
                onChange={(e) => handleChange('farmerName', e.target.value)}
              />
              <input
                className="w-full rounded-lg border border-slate-200 p-2"
                placeholder="Location"
                value={form.location}
                onChange={(e) => handleChange('location', e.target.value)}
              />
              <input
                className="w-full rounded-lg border border-slate-200 p-2"
                placeholder="Crop Type"
                value={form.cropType}
                onChange={(e) => handleChange('cropType', e.target.value)}
              />
              <input
                className="w-full rounded-lg border border-slate-200 p-2"
                placeholder="Land Size (hectare)"
                value={form.landSize}
                onChange={(e) => handleChange('landSize', e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
