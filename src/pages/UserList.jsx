import React, { useState, useEffect } from 'react';
import useAxios, { AxiosSource } from '../hooks/useAxios';
import Swal from 'sweetalert2';

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [showPasswords, setShowPasswords] = useState({});
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const axiosLink = useAxios(AxiosSource);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axiosLink.get('/users');
        setUsers(res.data);
      } catch (err) {
        Swal.fire({ icon: 'error', title: 'Oops...', text: 'Failed to fetch users!' });
      }
    };
    fetchUsers();
  }, [axiosLink]);

  const showAlert = (icon, title, msg) => Swal.fire({ icon, title, text: msg });

  const createUser = async () => {
    try {
      const res = await axiosLink.post('/users', {});
      setUsers([...users, res.data]);
      Swal.fire({
        title: '✅ User Created!',
        html: `<div style="background: linear-gradient(135deg, #667eea, #764ba2); color: white; padding: 15px; border-radius: 10px;">
          <p><strong>SL No:</strong> ${res.data.slNo}</p>
          <p><strong>User ID:</strong> ${res.data.userId}</p>
          <p><strong>Password:</strong> ${res.data.password}</p>
          <p><strong>Registered:</strong> ${new Date(res.data.registeredAt).toLocaleString()}</p>
        </div>`
      });
    } catch (err) {
      showAlert('error', 'Creation Failed', 'Please try again!');
    }
  };

  const deleteUser = async (id, name) => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: `User ${name} will be deleted permanently!`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      confirmButtonText: 'Yes, delete it!'
    });

    if (result.isConfirmed) {
      try {
        Swal.fire({ title: 'Deleting...', allowOutsideClick: false, didOpen: () => Swal.showLoading() });
        await axiosLink.delete(`/users/${id}`);
        setUsers(users.filter(u => u._id !== id));
        Swal.fire({ icon: 'success', title: 'Deleted!', timer: 1500, showConfirmButton: false });
      } catch (err) {
        showAlert('error', 'Error!', err.response?.data?.error || 'Failed to delete user');
      }
    }
  };

  const viewProfile = (user) => {
    Swal.fire({
      title: '👤 User Profile',
      html: `<div style="text-align: left; background: #f3f4f6; padding: 15px; border-radius: 10px;">
        <p><strong>SL No:</strong> <span style="background:#e0e7ff; padding:3px 10px; border-radius:15px;">${user.slNo}</span></p>
        <p><strong>User ID:</strong> <span style="font-family:monospace; background:#dbeafe; padding:3px 10px; border-radius:15px;">${user.userId}</span></p>
        <p><strong>Password:</strong> <span style="font-family:monospace; background:#fee2e2; padding:3px 10px; border-radius:15px;">${user.password}</span></p>
        <p><strong>Registered:</strong> <span style="background:#dcfce7; padding:3px 10px; border-radius:15px;">${new Date(user.registeredAt).toLocaleString()}</span></p>
      </div>`,
      icon: 'info'
    });
  };

  const togglePassword = (id) => setShowPasswords(prev => ({ ...prev, [id]: !prev[id] }));

  const copyToClipboard = (text, type) => {
    navigator.clipboard.writeText(text);
    Swal.fire({ icon: 'success', title: 'Copied!', text: `${type} copied`, timer: 1500, showConfirmButton: false });
  };

  // Mobile Card Component (inline)
  const MobileCard = ({ user }) => (
    <div className="bg-white rounded-lg shadow-md p-4 mb-4 border">
      <div className="flex justify-between items-center mb-3">
        <span className="bg-yellow-200 px-3 py-1 rounded-full font-bold">SL: {user.slNo}</span>
        <div className="dropdown dropdown-end">
          <button className="btn btn-sm bg-purple-500 text-white">Manage ▼</button>
          <ul className="dropdown-content menu p-2 shadow bg-white rounded-box w-40">
            <li><button onClick={() => viewProfile(user)}>👤 Profile</button></li>
            <li><button onClick={() => deleteUser(user._id, user.userId)} className="text-red-600">🗑️ Delete</button></li>
          </ul>
        </div>
      </div>
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <span className="font-semibold w-[70px]">User ID:</span>
          <span className="font-mono text-sm break-all">{user.userId}</span>
          <button onClick={() => copyToClipboard(user.userId, 'User ID')}>📋</button>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-semibold w-[70px]">Password:</span>
          <span className="font-mono text-sm">{showPasswords[user._id] ? user.password : '••••••••'}</span>
          <button onClick={() => togglePassword(user._id)}>{showPasswords[user._id] ? '🔒' : '👁️'}</button>
          <button onClick={() => copyToClipboard(user.password, 'Password')}>📋</button>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-semibold w-[70px]">Registered:</span>
          <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
            {new Date(user.registeredAt).toLocaleString()}
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="p-4 max-w-7xl mx-auto">
      <h2 className="text-2xl md:text-3xl text-center font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-4">
        Users List
      </h2>
      
      <div className="text-center mb-4">
        <button onClick={createUser} className="bg-gradient-to-r from-green-400 to-blue-500 text-white px-6 py-2 rounded-full hover:scale-105">
          ✨ Create User
        </button>
      </div>

      {users.length === 0 ? (
        <div className="text-center p-8 bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg">
          <p>No users found. Create your first user! 🚀</p>
        </div>
      ) : (
        <>
          {/* Mobile Cards */}
          <div className="block md:hidden">
            {users.map(user => <MobileCard key={user._id} user={user} />)}
          </div>

          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full bg-white shadow-lg rounded-lg">
              <thead className="bg-gradient-to-r from-purple-600 to-blue-600 text-white">
                <tr>
                  <th className="p-3">SL</th><th className="p-3">User ID</th>
                  <th className="p-3">Password</th><th className="p-3">Registered</th><th className="p-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user, i) => (
                  <tr key={user._id} className={`${i % 2 ? 'bg-gray-50' : 'bg-white'} hover:bg-purple-50`}>
                    <td className="p-3 text-center"><span className="bg-yellow-200 px-3 py-1 rounded-full">{user.slNo}</span></td>
                    <td className="p-3">
                      <span className="font-mono">{user.userId}</span>
                      <button onClick={() => copyToClipboard(user.userId, 'User ID')} className="ml-2">📋</button>
                    </td>
                    <td className="p-3">
                      <span className="font-mono">{showPasswords[user._id] ? user.password : '••••••••'}</span>
                      <button onClick={() => togglePassword(user._id)} className="mx-2">{showPasswords[user._id] ? '🔒' : '👁️'}</button>
                      <button onClick={() => copyToClipboard(user.password, 'Password')}>📋</button>
                    </td>
                    <td className="p-3">
                      <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                        {new Date(user.registeredAt).toLocaleDateString()}
                      </span>
                    </td>
                    <td className="p-3">
                      <div className="dropdown dropdown-end">
                        <button className="btn btn-sm bg-purple-500 text-white">Manage ▼</button>
                        <ul className="dropdown-content menu p-2 shadow bg-white rounded-box w-40">
                          <li><button onClick={() => viewProfile(user)}>👤 Profile</button></li>
                          <li><button onClick={() => deleteUser(user._id, user.userId)} className="text-red-600">🗑️ Delete</button></li>
                        </ul>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
};

export default UserList;