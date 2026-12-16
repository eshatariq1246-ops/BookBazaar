import { useState, useEffect } from 'react';
import { apiRequest } from '../services/api.js';

function Profile() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    async function loadProfile() {
      try {
        const data = await apiRequest('/api/users/me');
        const u = data.user || data;
        setName(u.name || '');
        setEmail(u.email || '');
        setPhone(u.phone || '');
      } catch (err) {
        setError(err.message);
      }
      setLoading(false);
    }

    loadProfile();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (name.trim().length < 2) {
      setError('Name must be at least 2 characters');
      return;
    }
    if (phone && !/^[0-9+\-\s]{10,15}$/.test(phone)) {
      setError('Enter a valid phone number');
      return;
    }

    try {
      setSaving(true);
      await apiRequest('/api/users/me', 'PUT', {
        name: name.trim(),
        phone: phone.trim(),
      });
      setSuccess('Profile updated');
    } catch (err) {
      setError(err.message);
    }
    setSaving(false);
  };

  if (loading) {
    return <p className="loader">Loading...</p>;
  }

  return (
    <div className="page">
      <h2>My Profile</h2>

      <form className="form" onSubmit={handleSubmit}>
        <label>Name</label>
        <input value={name} onChange={(e) => setName(e.target.value)} />

        <label>Email</label>
        <input value={email} disabled />

        <label>Phone</label>
        <input
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="03xx xxxxxxx"
        />

        {error && <p className="error">{error}</p>}
        {success && <p className="success-box">{success}</p>}

        <button className="btn" type="submit" disabled={saving}>
          {saving ? 'Saving...' : 'Save changes'}
        </button>
      </form>
    </div>
  );
}

export default Profile;