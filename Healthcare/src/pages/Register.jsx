import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { API } from '../utils/api';

const Register = () => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [serverError, setServerError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm();

  const onSubmit = async (data) => {
    setLoading(true);
    setSuccess(false);
    setServerError('');

    try {
      const resp = await fetch(`${API}/newRegister`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
      });

      const result = await resp.json();

      if (resp.ok) {
        setSuccess(true);
      } else {
        setServerError(result.message || 'Registration failed');
      }
    } catch (error) {
      setServerError('Server error. Try again.');
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-sky-100 via-white to-emerald-100">

      <Navbar />

      <div className="text-center py-8 px-4">
        <h1 className="text-4xl font-bold text-gray-800">
          Create Your Account
        </h1>
        <p className="text-gray-500 mt-2">
          Join our healthcare system
        </p>
      </div>

      <div className="flex-grow flex justify-center px-4 pb-10">

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="w-full max-w-4xl bg-white shadow-2xl rounded-2xl p-8 space-y-6"
        >

          {success && (
            <div className="bg-green-100 text-green-700 p-3 rounded-lg text-sm">
              Registration successful 🎉
            </div>
          )}

          {serverError && (
            <div className="bg-red-100 text-red-700 p-3 rounded-lg text-sm">
              {serverError}
            </div>
          )}

          <div className="grid md:grid-cols-2 gap-8">

            {/* LEFT */}
            <div className="space-y-4">

              <input
                {...register('firstName', { required: true })}
                placeholder="First Name"
                className="w-full border px-3 py-2 rounded-lg"
              />
              {errors.firstName && <p className="text-red-500 text-xs">Required</p>}

              <input
                {...register('lastName', { required: true })}
                placeholder="Last Name"
                className="w-full border px-3 py-2 rounded-lg"
              />

              <input
                {...register('email', { required: true })}
                placeholder="Email"
                className="w-full border px-3 py-2 rounded-lg"
              />

              <input
                {...register('phone', { required: true })}
                placeholder="Phone"
                className="w-full border px-3 py-2 rounded-lg"
              />

              <input
                type="password"
                {...register('password', { required: true })}
                placeholder="Password"
                className="w-full border px-3 py-2 rounded-lg"
              />

              {/* DOB FIX HERE */}
              <input
                type="date"
                {...register('DOB', { required: true })}
                className="w-full border px-3 py-2 rounded-lg"
              />
              {errors.DOB && <p className="text-red-500 text-xs">DOB required</p>}
            </div>

            {/* RIGHT */}
            <div className="space-y-4">

              <input
                {...register('addressLine1', { required: true })}
                placeholder="Address Line 1"
                className="w-full border px-3 py-2 rounded-lg"
              />

              <input
                {...register('addressLine2')}
                placeholder="Address Line 2"
                className="w-full border px-3 py-2 rounded-lg"
              />

              <input
                {...register('city', { required: true })}
                placeholder="City"
                className="w-full border px-3 py-2 rounded-lg"
              />

              <input
                {...register('state', { required: true })}
                placeholder="State"
                className="w-full border px-3 py-2 rounded-lg"
              />

              <input
                {...register('pincode', { required: true })}
                placeholder="PIN Code"
                className="w-full border px-3 py-2 rounded-lg"
              />

              <select
                {...register('bloodGroup', { required: true })}
                className="w-full border px-3 py-2 rounded-lg"
              >
                <option value="">Blood Group</option>
                {['A+','A-','B+','B-','AB+','AB-','O+','O-'].map(bg => (
                  <option key={bg} value={bg}>{bg}</option>
                ))}
              </select>

              <div className="flex gap-3">
                {['male','female','other'].map(g => (
                  <label key={g} className="flex gap-1">
                    <input type="radio" value={g} {...register('gender', { required: true })} />
                    {g}
                  </label>
                ))}
              </div>

            </div>
          </div>

          <button
            disabled={loading}
            className={`w-full py-3 rounded-lg font-semibold ${
              loading ? 'bg-gray-400' : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            {loading ? 'Creating...' : 'Register'}
          </button>

        </form>
      </div>

      <Footer />
    </div>
  );
};

export default Register;