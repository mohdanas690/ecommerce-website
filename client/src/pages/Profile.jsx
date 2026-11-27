import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { updateProfile, changePassword } from '../api/auth.api';
import { useToast } from '../components/common/Toast';

export default function Profile() {
  const { user, login } = useAuth();
  const showToast = useToast();

  const [profileForm, setProfileForm] = useState({ name: user?.name || '' });
  const [pwForm, setPwForm] = useState({ currentPassword: '', newPassword: '' });
  const [profileLoading, setProfileLoading] = useState(false);
  const [pwLoading, setPwLoading] = useState(false);
  const [pwError, setPwError] = useState('');

  const handleProfileSave = async (e) => {
    e.preventDefault();
    setProfileLoading(true);
    try {
      await updateProfile(profileForm);
      showToast?.('Profile updated!');
    } catch (err) {
      showToast?.(err.response?.data?.message || 'Update failed', 'error');
    } finally {
      setProfileLoading(false);
    }
  };

  const handlePwSave = async (e) => {
    e.preventDefault();
    setPwError('');
    if (pwForm.newPassword.length < 8) {
      setPwError('New password must be at least 8 characters');
      return;
    }
    setPwLoading(true);
    try {
      await changePassword(pwForm);
      showToast?.('Password changed!');
      setPwForm({ currentPassword: '', newPassword: '' });
    } catch (err) {
      setPwError(err.response?.data?.message || 'Failed to change password');
    } finally {
      setPwLoading(false);
    }
  };

  return (
    <div className="page-container profile-page">
      <h1>My Profile</h1>

      <div className="profile-grid">
        {/* Profile card */}
        <div className="auth-card">
          <div className="avatar-block">
            <div className="avatar-circle">{user?.name?.[0]?.toUpperCase()}</div>
            <div>
              <strong>{user?.name}</strong>
              <small>{user?.email}</small>
              <span className="role-badge">{user?.role}</span>
            </div>
          </div>

          <form onSubmit={handleProfileSave} className="auth-form" style={{ marginTop: 24 }}>
            <div className="form-group">
              <label>Full Name</label>
              <input
                value={profileForm.name}
                onChange={(e) => setProfileForm({ name: e.target.value })}
                required
                minLength={2}
              />
            </div>
            <button type="submit" className="primary-button full-width" disabled={profileLoading}>
              {profileLoading ? 'Saving...' : 'Save Changes'}
            </button>
          </form>
        </div>

        {/* Change password */}
        <div className="auth-card">
          <h2>Change Password</h2>
          {pwError && <div className="alert alert-error">{pwError}</div>}
          <form onSubmit={handlePwSave} className="auth-form" style={{ marginTop: 16 }}>
            <div className="form-group">
              <label>Current Password</label>
              <input
                type="password"
                value={pwForm.currentPassword}
                onChange={(e) => setPwForm({ ...pwForm, currentPassword: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>New Password</label>
              <input
                type="password"
                value={pwForm.newPassword}
                onChange={(e) => setPwForm({ ...pwForm, newPassword: e.target.value })}
                required
              />
            </div>
            <button type="submit" className="primary-button full-width" disabled={pwLoading}>
              {pwLoading ? 'Updating...' : 'Update Password'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
