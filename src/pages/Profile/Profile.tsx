import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import { UserService } from "../../services/user.service";
import { Link } from "react-router-dom";

interface UserProfile {
  id: number;
  fullName: string;
  email: string;
  dateOfBirth: string | null;
  address: string | null;
  role: string;
}

export default function Profile() {
  const { user, logout } = useAuth();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [changingPassword, setChangingPassword] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    dateOfBirth: "",
    address: ""
  });
  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (user) {
      fetchProfile();
    }
  }, [user]);

  const fetchProfile = async () => {
    try {
      const response = await UserService.getMe();
      setProfile(response.data);
      setFormData({
        fullName: response.data.fullName || "",
        dateOfBirth: response.data.dateOfBirth || "",
        address: response.data.address || ""
      });
    } catch (error) {
      console.error('Failed to fetch profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setMessage("");
    
    try {
      await UserService.updateMe(formData);
      setMessage("Profile updated successfully!");
      setEditing(false);
      fetchProfile();
    } catch (error: any) {
      setError(error.response?.data?.message || "Failed to update profile");
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setMessage("");
    
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setError("New passwords don't match");
      return;
    }
    
    try {
      await UserService.changePassword({
        currentPassword: passwordData.currentPassword,
        newPassword: passwordData.newPassword
      });
      setMessage("Password changed successfully!");
      setChangingPassword(false);
      setPasswordData({ currentPassword: "", newPassword: "", confirmPassword: "" });
    } catch (error: any) {
      setError(error.response?.data?.message || "Failed to change password");
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="bg-slate-800 p-8 rounded-lg">
          <h2 className="text-2xl font-bold text-white mb-4">Access Denied</h2>
          <p className="text-gray-300 mb-4">Please login to view your profile</p>
          <Link to="/login" className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded text-white">
            Login
          </Link>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-gray-400 border-t-white rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 p-6">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Profile Information */}
        <div className="bg-slate-800 rounded-lg p-6">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold text-white">Profile</h1>
            <button
              onClick={() => setEditing(!editing)}
              className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded text-white"
            >
              {editing ? "Cancel" : "Edit Profile"}
            </button>
          </div>

          {message && (
            <div className="mb-4 p-3 bg-green-900/50 border border-green-700 rounded text-green-200">
              {message}
            </div>
          )}

          {error && (
            <div className="mb-4 p-3 bg-red-900/50 border border-red-700 rounded text-red-200">
              {error}
            </div>
          )}

          {editing ? (
            <form onSubmit={handleUpdateProfile} className="space-y-4">
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full p-3 bg-gray-700 text-white rounded border border-gray-600 focus:border-blue-500 focus:outline-none"
                  required
                />
              </div>
              
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-1">
                  Date of Birth
                </label>
                <input
                  type="date"
                  value={formData.dateOfBirth}
                  onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
                  className="w-full p-3 bg-gray-700 text-white rounded border border-gray-600 focus:border-blue-500 focus:outline-none"
                />
              </div>
              
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-1">
                  Address
                </label>
                <textarea
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full p-3 bg-gray-700 text-white rounded border border-gray-600 focus:border-blue-500 focus:outline-none"
                  rows={3}
                />
              </div>
              
              <button
                type="submit"
                className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded text-white"
              >
                Save Changes
              </button>
            </form>
          ) : (
            <div className="space-y-4">
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-1">
                  Full Name
                </label>
                <p className="text-white bg-gray-700 p-3 rounded">{profile?.fullName}</p>
              </div>
              
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-1">
                  Email
                </label>
                <p className="text-white bg-gray-700 p-3 rounded">{profile?.email}</p>
              </div>
              
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-1">
                  Date of Birth
                </label>
                <p className="text-white bg-gray-700 p-3 rounded">
                  {profile?.dateOfBirth || "Not set"}
                </p>
              </div>
              
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-1">
                  Address
                </label>
                <p className="text-white bg-gray-700 p-3 rounded">
                  {profile?.address || "Not set"}
                </p>
              </div>
              
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-1">
                  Role
                </label>
                <p className="text-white bg-gray-700 p-3 rounded">{profile?.role}</p>
              </div>
            </div>
          )}
        </div>

        {/* Change Password */}
        <div className="bg-slate-800 rounded-lg p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-white">Change Password</h2>
            <button
              onClick={() => setChangingPassword(!changingPassword)}
              className="bg-yellow-600 hover:bg-yellow-700 px-4 py-2 rounded text-white"
            >
              {changingPassword ? "Cancel" : "Change Password"}
            </button>
          </div>

          {changingPassword && (
            <form onSubmit={handleChangePassword} className="space-y-4">
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-1">
                  Current Password
                </label>
                <input
                  type="password"
                  value={passwordData.currentPassword}
                  onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                  className="w-full p-3 bg-gray-700 text-white rounded border border-gray-600 focus:border-blue-500 focus:outline-none"
                  required
                />
              </div>
              
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-1">
                  New Password
                </label>
                <input
                  type="password"
                  value={passwordData.newPassword}
                  onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                  className="w-full p-3 bg-gray-700 text-white rounded border border-gray-600 focus:border-blue-500 focus:outline-none"
                  required
                  minLength={8}
                />
              </div>
              
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-1">
                  Confirm New Password
                </label>
                <input
                  type="password"
                  value={passwordData.confirmPassword}
                  onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                  className="w-full p-3 bg-gray-700 text-white rounded border border-gray-600 focus:border-blue-500 focus:outline-none"
                  required
                  minLength={8}
                />
              </div>
              
              <button
                type="submit"
                className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded text-white"
              >
                Change Password
              </button>
            </form>
          )}
        </div>

        {/* Actions */}
        <div className="bg-slate-800 rounded-lg p-6">
          <div className="flex gap-4">
            <Link 
              to="/orders" 
              className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded text-white"
            >
              My Orders
            </Link>
            <button
              onClick={logout}
              className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded text-white"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}