import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

import { api } from '../utils/api';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm();

  const onSubmit = async (data) => {
    setLoading(true);
    setServerError('');

    try {
      // ✅ USE API WRAPPER (NO RAW FETCH)
      const result = await api.post('/login', data);

      // save auth globally
      login(result.user, result.token);

      const role = result.user?.role;

      // role-based navigation
      if (role === 'admin') {
        navigate('/admin-dashboard');
      } else if (role === 'doctor') {
        navigate('/doctor-dashboard');
      } else {
        navigate('/patient-portal');
      }

    } catch (error) {
      setServerError(error.message || 'Login failed. Try again.');
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 via-white to-blue-100">

      <Navbar />

      <div className="flex-grow flex items-center justify-center px-4">

        <div className="w-full max-w-4xl grid md:grid-cols-2 bg-white shadow-2xl rounded-2xl overflow-hidden">

          {/* LEFT PANEL */}
          <div className="hidden md:flex flex-col justify-center p-10 bg-gradient-to-br from-blue-600 to-cyan-500 text-white">
            <h1 className="text-3xl font-bold mb-3">Welcome Back 👋</h1>
            <p className="text-sm opacity-90">
              Access your dashboard and manage appointments easily.
            </p>
          </div>

          {/* RIGHT PANEL */}
          <div className="p-8">

            <h2 className="text-2xl font-bold text-center text-gray-700 mb-6">
              Login
            </h2>

            {serverError && (
              <div className="bg-red-100 text-red-700 text-sm p-2 rounded mb-4">
                {serverError}
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

              {/* EMAIL */}
              <div>
                <label className="text-sm text-gray-600">Email</label>
                <input
                  {...register('email', {
                    required: 'Email is required'
                  })}
                  className="w-full px-4 py-2 border rounded-lg"
                  placeholder="xyz@gmail.com"
                />
                {errors.email && (
                  <p className="text-red-500 text-sm">
                    {errors.email.message}
                  </p>
                )}
              </div>

              {/* PASSWORD */}
              <div>
                <label className="text-sm text-gray-600">Password</label>
                <input
                  type="password"
                  {...register('password', {
                    required: 'Password is required'
                  })}
                  className="w-full px-4 py-2 border rounded-lg"
                  placeholder="••••••••"
                />
                {errors.password && (
                  <p className="text-red-500 text-sm">
                    {errors.password.message}
                  </p>
                )}
              </div>

              {/* BUTTON */}
              <button
                type="submit"
                disabled={loading}
                className={`w-full py-3 rounded-lg font-semibold transition ${
                  loading
                    ? 'bg-gray-400 cursor-not-allowed'
                    : 'bg-blue-600 hover:bg-blue-700 text-white'
                }`}
              >
                {loading ? 'Logging in...' : 'Login'}
              </button>

            </form>

          </div>

        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Login;