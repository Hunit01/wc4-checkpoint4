/**
 * Register.tsx
 * Component: Student Registration Form
 * Description: Handles new student registration with client-side validation.
 *              On successful registration, redirects to Login page after 2 seconds.
 * Author: [Your Name] | Student ID: [Your ID]
 */

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { registerStudent } from '../services/authService';
import './Auth.css';

/**
 * Interface: RegisterData
 * Defines the shape of the registration form data
 */
interface RegisterData {
  name: string;
  email: string;
  contactNumber: string;
  gender: string;
  password: string;
  confirmPassword: string;
}

/**
 * Register Component
 * Renders a registration form and handles form submission
 */
const Register: React.FC = () => {
  // Hook to programmatically navigate between routes
  const navigate = useNavigate();

  // State: stores all form field values
  const [formData, setFormData] = useState<RegisterData>({
    name: '',
    email: '',
    contactNumber: '',
    gender: '',
    password: '',
    confirmPassword: '',
  });

  // State: stores error message to display to user
  const [error, setError] = useState('');

  // State: stores success message after registration
  const [success, setSuccess] = useState('');

  // State: tracks loading state during API call
  const [loading, setLoading] = useState(false);

  /**
   * handleChange
   * Updates formData state when any input/select value changes
   * Also clears error message on each keystroke
   */
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError(''); // Clear previous error on input change
  };

  /**
   * validateForm
   * Performs client-side validation before submitting to backend
   * Returns true if all fields are valid, false otherwise
   */
  const validateForm = (): boolean => {
    if (!formData.name.trim())
      { setError('Full name is required.'); return false; }
    if (!formData.email.trim())
      { setError('Email is required.'); return false; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      { setError('Invalid email format.'); return false; }
    if (!formData.contactNumber.trim())
      { setError('Contact number is required.'); return false; }
    if (!formData.gender)
      { setError('Please select gender.'); return false; }
    if (formData.password.length < 6)
      { setError('Password must be at least 6 characters.'); return false; }
    if (formData.password !== formData.confirmPassword)
      { setError('Passwords do not match.'); return false; }
    return true;
  };

  /**
   * handleSubmit
   * Handles form submission:
   * 1. Prevents default browser form submit
   * 2. Validates form fields
   * 3. Calls registerStudent API
   * 4. Redirects to /login on success
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // Prevent page reload on submit
    if (!validateForm()) return; // Stop if validation fails

    setLoading(true); // Show loading state on button
    try {
      // Call backend registration API
      const response = await registerStudent(formData);
      setSuccess(response.message);
      setError('');

      // Redirect to login page after 2 seconds
      setTimeout(() => navigate('/login'), 2000);
    } catch (err: any) {
      // Show error from backend or fallback message
      setError(err.response?.data?.message || 'Registration failed.');
      setSuccess('');
    } finally {
      setLoading(false); // Reset loading state
    }
  };

  // ── Render ──────────────────────────────────────────────────────────────────
  return (
    <div className="auth-container">
      <div className="auth-card">

        {/* Header Section */}
        <div className="auth-header">
          <h1>🎓 School Registration</h1>
          <p>Create your student account</p>
        </div>

        {/* Registration Form */}
        <form onSubmit={handleSubmit} className="auth-form">

          {/* Full Name Field */}
          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
            />
          </div>

          {/* Email Field */}
          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
            />
          </div>

          {/* Contact Number Field */}
          <div className="form-group">
            <label>Contact Number</label>
            <input
              type="tel"
              name="contactNumber"
              value={formData.contactNumber}
              onChange={handleChange}
              placeholder="Enter contact number"
            />
          </div>

          {/* Gender Dropdown */}
          <div className="form-group">
            <label>Gender</label>
            <select name="gender" value={formData.gender} onChange={handleChange}>
              <option value="">-- Select Gender --</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>

          {/* Password Field */}
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Minimum 6 characters"
            />
          </div>

          {/* Confirm Password Field */}
          <div className="form-group">
            <label>Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Re-enter password"
            />
          </div>

          {/* Error Alert — shown only when error exists */}
          {error && <div className="alert alert-error">{error}</div>}

          {/* Success Alert — shown on successful registration */}
          {success && <div className="alert alert-success">{success}</div>}

          {/* Submit Button — disabled during API call */}
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Registering...' : 'Register'}
          </button>
        </form>

        {/* Footer: Link to Login page */}
        <div className="auth-footer">
          <p>Already have an account? <Link to="/login">Login here</Link></p>
        </div>
      </div>
    </div>
  );
};

export default Register;