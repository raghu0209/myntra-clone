import React from 'react'
import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import UserContext from '../../contexts/UserContext';       

const Profile = () => {
    const { user, logout } = useContext(UserContext);
    const navigate = useNavigate();
    console.log(user);
    
  return (
    <div className='w-full min-h-[calc(100vh-200px)] p-4 sm:p-8 flex justify-center items-center bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800'>
        <div className='w-full max-w-2xl bg-white rounded-2xl shadow-xl p-6 md:p-12 dark:bg-gray-800 dark:shadow-none'>
            {/* Profile Image Section */}
            <div className='flex flex-col items-center mb-8'>
                <div className='w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center shadow-lg mb-4 ring-4 ring-emerald-100'>
                    <span className='text-4xl sm:text-5xl font-bold text-white'>
                        {user.name?.charAt(0).toUpperCase()}
                    </span>
                </div>
                <h2 className='text-4xl font-bold text-gray-800 mb-2'>
                    Hi, {user.name}!
                </h2>
                <p className='text-gray-500 text-sm uppercase tracking-wide'>Member Profile</p>
            </div>

            {/* Info Cards Grid */}
            <div className='space-y-4'>
                <div className='bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl p-5 border border-blue-200 hover:shadow-md transition-shadow duration-300 dark:from-gray-700 dark:to-gray-700 dark:border-gray-700 dark:text-white'>
                    <p className='text-xs font-semibold text-blue-600 uppercase tracking-wider mb-1'>Email Address</p>
                    <p className='text-gray-800 text-lg font-medium'>{user.email}</p>
                </div>

                <div className='bg-gradient-to-r from-purple-50 to-purple-100 rounded-xl p-5 border border-purple-200 hover:shadow-md transition-shadow duration-300 dark:from-gray-700 dark:to-gray-700 dark:border-gray-700 dark:text-white'>
                    <p className='text-xs font-semibold text-purple-600 uppercase tracking-wider mb-1'>Mobile Number</p>
                    <p className='text-gray-800 text-lg font-medium'>{user.mobile}</p>
                </div>

                <div className='bg-gradient-to-r from-emerald-50 to-emerald-100 rounded-xl p-5 border border-emerald-200 hover:shadow-md transition-shadow duration-300 dark:from-gray-700 dark:to-gray-700 dark:border-gray-700 dark:text-white'>
                    <p className='text-xs font-semibold text-emerald-600 uppercase tracking-wider mb-1'>Total Orders</p>
                    <p className='text-gray-800 text-3xl font-bold'>{user.orders.length}</p>
                </div>
            </div>
                <div className='mt-6 flex justify-center'>
                    <button
                        onClick={() => {
                            // clear auth and redirect to login
                            if (typeof logout === 'function') logout();
                            navigate('/login');
                        }}
                        className='px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors'
                    >
                        Logout
                    </button>
                </div>

        </div>
    </div>
  )
}

export default Profile