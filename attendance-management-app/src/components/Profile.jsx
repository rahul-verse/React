import React, { useState } from 'react';
import { useUser } from '../contexts/UserContext';
import { useTheme } from '../contexts/ThemeContext';

const Profile = () => {
  const { user, updateUser } = useUser();
  const [isEditing, setIsEditing] = useState(false);
  const [profilePicture, setProfilePicture] = useState(null);
  const [documents, setDocuments] = useState([]);
  const { colors } = useTheme();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    updateUser({ ...user, [name]: value });
  };

  const handleEditToggle = () => {
    setIsEditing(!isEditing);
  };



  const handleDocumentChange = (e) => {
    const files = Array.from(e.target.files);
    setDocuments(files);
  };

  const handleDocumentUpload = () => {
    // Handle document upload logic here
    console.log('Uploading documents:', documents);
  };

  return (
    <div className={`${colors.bg} ${colors.border} p-8`}>
      <div className={`max-w-4xl mx-auto ${colors.cardBg} ${colors.border} rounded-lg shadow-md overflow-hidden`}>
        <div className="grid grid-cols-1 md:grid-cols-3 ${colors.border}">
          <div className={"md:col-span-1 p-8 ${colors.bg} border-r ${colors.border}"}>
            <div className="flex flex-col items-center ${colors.border}">
            
              <h2 className={`mt-4 text-2xl font-bold ${colors.text}`}>{user.name} </h2>
              <p className={`${colors.textSecondary}`}>{user.role}</p>
            </div>
          </div>
          <div className="md:col-span-2 p-8">
            <div className="flex justify-between items-center mb-6">
              <h3 className={`text-xl font-bold ${colors.text}`}>Personal Details</h3>
              <button
                onClick={handleEditToggle}
                className={`${colors.accent} ${colors.accentHover} text-white font-bold py-2 px-4 rounded-full transition duration-300`}
              >
                {isEditing ? 'Save' : 'Edit'}
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className={`block ${colors.textSecondary} text-sm font-bold mb-2`}>Name</label>
                {isEditing ? (
                  <input
                    type="text"
                    name="name"
                    value={user.name}
                    onChange={handleInputChange}
                    className={`shadow appearance-none border rounded w-full py-2 px-3 ${colors.text} leading-tight focus:outline-none focus:shadow-outline`}
                  />
                ) : (
                  <p className={`${colors.text}`}>{user.name}</p>
                )}
              </div>
              <div>
                <label className={`block ${colors.textSecondary} text-sm font-bold mb-2`}>Email</label>
                {isEditing ? (
                  <input
                    type="email"
                    name="email"
                    value={user.email}
                    onChange={handleInputChange}
                    className={`shadow appearance-none border rounded w-full py-2 px-3 ${colors.text} leading-tight focus:outline-none focus:shadow-outline`}
                  />
                ) : (
                  <p className={`${colors.text}`}>{user.email}</p>
                )}
              </div>
              <div>
                <label className={`block ${colors.textSecondary} text-sm font-bold mb-2`}>Phone</label>
                {isEditing ? (
                  <input
                    type="text"
                    name="phone"
                    value={user.phone}
                    onChange={handleInputChange}
                    className={`shadow appearance-none border rounded w-full py-2 px-3 ${colors.text} leading-tight focus:outline-none focus:shadow-outline`}
                  />
                ) : (
                  <p className={`${colors.text}`}>{user.phone}</p>
                )}
              </div>
              <div>
                <label className={`block ${colors.textSecondary} text-sm font-bold mb-2`}>Address</label>
                {isEditing ? (
                  <input
                    type="text"
                    name="address"
                    value={user.address}
                    onChange={handleInputChange}
                    className={`shadow appearance-none border rounded w-full py-2 px-3 ${colors.text} leading-tight focus:outline-none focus:shadow-outline`}
                  />
                ) : (
                  <p className={`${colors.text}`}>{user.address}</p>
                )}
              </div>
            </div>
            <hr className={`my-8 ${colors.border}`} />
            <div>
              <h3 className={`text-xl font-bold ${colors.text} mb-4`}>Work Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className={`block ${colors.textSecondary} text-sm font-bold mb-2`}>Department</label>
                  <p className={`${colors.text}`}>{user.department}</p>
                </div>
                <div>
                  <label className={`block ${colors.textSecondary} text-sm font-bold mb-2`}>Manager</label>
                  <p className={`${colors.text}`}>{user.manager}</p>
                </div>
              </div>
            </div>
            <hr className={`my-8 ${colors.border}`} />
            <div>
              <h3 className={`text-xl font-bold ${colors.text} mb-4`}>Documents</h3>
              <div className="flex items-center">
                <label
                  htmlFor="documentInput"
                  className={`${colors.accent} ${colors.accentHover} text-white font-bold py-2 px-4 rounded-full transition duration-300 cursor-pointer`}
                >
                  Choose Files
                  <input
                    id="documentInput"
                    type="file"
                    multiple
                    className="hidden"
                    onChange={handleDocumentChange}
                  />
                </label>
                <button
                  onClick={handleDocumentUpload}
                  className="ml-4 bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-full transition duration-300"
                >
                  Upload
                </button>
              </div>
              <ul className="mt-4">
                {documents.map((doc, index) => (
                  <li key={index} className={`${colors.text}`}>{doc.name}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;