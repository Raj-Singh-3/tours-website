// import React from 'react';
// import { useAuth } from '../AuthContext';

// const Admin = () => {
//   const { currentUser } = useAuth();

//   return (
//     <div className="min-h-screen pt-20 bg-gray-50">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
//         <h1 className="text-3xl font-bold text-gray-800 mb-8">Admin Dashboard</h1>
        
//         <div className="bg-white shadow rounded-lg p-6">
//           <h2 className="text-xl font-semibold text-gray-700 mb-4">Welcome, {currentUser?.name}!</h2>
//           <p className="text-gray-600">This is the admin panel where you can manage users, tours, and other administrative tasks.</p>
          
//           <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
//             <div className="bg-blue-50 p-4 rounded-lg">
//               <h3 className="text-lg font-medium text-blue-800">User Management</h3>
//               <p className="text-blue-600 mt-2">Manage registered users and their permissions</p>
//             </div>
            
//             <div className="bg-green-50 p-4 rounded-lg">
//               <h3 className="text-lg font-medium text-green-800">Tour Management</h3>
//               <p className="text-green-600 mt-2">Create, edit, and manage tour packages</p>
//             </div>
            
//             <div className="bg-purple-50 p-4 rounded-lg">
//               <h3 className="text-lg font-medium text-purple-800">Bookings</h3>
//               <p className="text-purple-600 mt-2">View and manage tour bookings</p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Admin;











// import React, { useState, useEffect } from 'react';
// import { useAuth } from '../AuthContext';

// const Admin = () => {
//   const { currentUser } = useAuth();
//   const [activeTab, setActiveTab] = useState('dashboard');
//   const [tours, setTours] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [formData, setFormData] = useState({
//     name: '',
//     image: '',
//     description: '',
//     duration: '',
//     price: '',
//     groupSize: '',
//     isActive: true
//   });
//   const [editingTour, setEditingTour] = useState(null);
//   const [message, setMessage] = useState('');

//   useEffect(() => {
//     if (activeTab === 'tours') {
//       fetchTours();
//     }
//   }, [activeTab]);

//   const fetchTours = async () => {
//     try {
//       setLoading(true);
//       const token = localStorage.getItem('token');
//       const response = await fetch('http://localhost:5000/api/admin/tours', {
//         headers: {
//           'Authorization': `Bearer ${token}`
//         }
//       });
      
//       if (response.ok) {
//         const data = await response.json();
//         setTours(data);
//       } else {
//         setMessage('Failed to fetch tours');
//       }
//     } catch (error) {
//       setMessage('Failed to fetch tours');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleInputChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData({
//       ...formData,
//       [name]: type === 'checkbox' ? checked : value
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
    
//     try {
//       setMessage('');
//       const token = localStorage.getItem('token');
//       const url = editingTour 
//         ? `http://localhost:5000/api/admin/tours/${editingTour._id}`
//         : 'http://localhost:5000/api/admin/tours';
      
//       const method = editingTour ? 'PUT' : 'POST';
      
//       const response = await fetch(url, {
//         method,
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${token}`
//         },
//         body: JSON.stringify(formData)
//       });
      
//       if (response.ok) {
//         const data = await response.json();
//         setMessage(editingTour ? 'Tour updated successfully' : 'Tour created successfully');
        
//         if (!editingTour) {
//           // Reset form after successful creation
//           setFormData({
//             name: '',
//             image: '',
//             description: '',
//             duration: '',
//             price: '',
//             groupSize: '',
//             isActive: true
//           });
//         }
        
//         setEditingTour(null);
//         fetchTours(); // Refresh the list
//       } else {
//         setMessage('Failed to save tour');
//       }
//     } catch (error) {
//       setMessage('Failed to save tour');
//     }
//   };

//   const handleEdit = (tour) => {
//     setEditingTour(tour);
//     setFormData({
//       name: tour.name,
//       image: tour.image,
//       description: tour.description,
//       duration: tour.duration,
//       price: tour.price,
//       groupSize: tour.groupSize,
//       isActive: tour.isActive
//     });
//   };

//   const handleCancelEdit = () => {
//     setEditingTour(null);
//     setFormData({
//       name: '',
//       image: '',
//       description: '',
//       duration: '',
//       price: '',
//       groupSize: '',
//       isActive: true
//     });
//   };

//   const handleDelete = async (id) => {
//     if (!window.confirm('Are you sure you want to delete this tour?')) {
//       return;
//     }
    
//     try {
//       const token = localStorage.getItem('token');
//       const response = await fetch(`http://localhost:5000/api/admin/tours/${id}`, {
//         method: 'DELETE',
//         headers: {
//           'Authorization': `Bearer ${token}`
//         }
//       });
      
//       if (response.ok) {
//         setMessage('Tour deleted successfully');
//         fetchTours(); // Refresh the list
//       } else {
//         setMessage('Failed to delete tour');
//       }
//     } catch (error) {
//       setMessage('Failed to delete tour');
//     }
//   };

//   const renderToursTab = () => {
//     if (loading) {
//       return (
//         <div className="flex justify-center py-8">
//           <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
//         </div>
//       );
//     }

//     return (
//       <div>
//         <div className="mb-6">
//           <h3 className="text-lg font-medium text-gray-800 mb-4">
//             {editingTour ? 'Edit Tour' : 'Add New Tour'}
//           </h3>
          
//           <form onSubmit={handleSubmit} className="bg-gray-50 p-4 rounded-lg mb-6">
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Tour Name</label>
//                 <input
//                   type="text"
//                   name="name"
//                   value={formData.name}
//                   onChange={handleInputChange}
//                   required
//                   className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
//                 />
//               </div>
              
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
//                 <input
//                   type="url"
//                   name="image"
//                   value={formData.image}
//                   onChange={handleInputChange}
//                   required
//                   className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
//                   placeholder="https://example.com/image.jpg"
//                 />
//               </div>
//             </div>
            
//             <div className="mb-4">
//               <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
//               <textarea
//                 name="description"
//                 value={formData.description}
//                 onChange={handleInputChange}
//                 required
//                 rows="3"
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
//               ></textarea>
//             </div>
            
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Duration</label>
//                 <input
//                   type="text"
//                   name="duration"
//                   value={formData.duration}
//                   onChange={handleInputChange}
//                   required
//                   className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
//                   placeholder="e.g., 7 days"
//                 />
//               </div>
              
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Price ($)</label>
//                 <input
//                   type="number"
//                   name="price"
//                   value={formData.price}
//                   onChange={handleInputChange}
//                   required
//                   min="0"
//                   step="0.01"
//                   className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
//                 />
//               </div>
              
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Group Size</label>
//                 <input
//                   type="text"
//                   name="groupSize"
//                   value={formData.groupSize}
//                   onChange={handleInputChange}
//                   required
//                   className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
//                   placeholder="e.g., Small (max 12)"
//                 />
//               </div>
//             </div>
            
//             <div className="mb-4">
//               <label className="flex items-center">
//                 <input
//                   type="checkbox"
//                   name="isActive"
//                   checked={formData.isActive}
//                   onChange={handleInputChange}
//                   className="rounded text-blue-600 focus:ring-blue-500"
//                 />
//                 <span className="ml-2 text-sm text-gray-700">Active (visible to users)</span>
//               </label>
//             </div>
            
//             <div className="flex space-x-2">
//               <button
//                 type="submit"
//                 className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
//               >
//                 {editingTour ? 'Update Tour' : 'Add Tour'}
//               </button>
              
//               {editingTour && (
//                 <button
//                   type="button"
//                   onClick={handleCancelEdit}
//                   className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600"
//                 >
//                   Cancel
//                 </button>
//               )}
//             </div>
//           </form>
//         </div>
        
//         {message && (
//           <div className={`p-3 rounded-md mb-4 ${message.includes('success') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
//             {message}
//           </div>
//         )}
        
//         <h3 className="text-lg font-medium text-gray-800 mb-4">All Tours</h3>
        
//         {tours.length === 0 ? (
//           <p className="text-gray-600">No tours found. Add your first tour above.</p>
//         ) : (
//           <div className="overflow-x-auto">
//             <table className="min-w-full divide-y divide-gray-200">
//               <thead className="bg-gray-50">
//                 <tr>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Duration</th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
//                 </tr>
//               </thead>
//               <tbody className="bg-white divide-y divide-gray-200">
//                 {tours.map((tour) => (
//                   <tr key={tour._id}>
//                     <td className="px-6 py-4 whitespace-nowrap">
//                       <div className="flex items-center">
//                         <div className="h-10 w-10 flex-shrink-0">
//                           <img className="h-10 w-10 rounded-md object-cover" src={tour.image} alt={tour.name} />
//                         </div>
//                         <div className="ml-4">
//                           <div className="text-sm font-medium text-gray-900">{tour.name}</div>
//                         </div>
//                       </div>
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{tour.duration}</td>
//                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${tour.price}</td>
//                     <td className="px-6 py-4 whitespace-nowrap">
//                       <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${tour.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
//                         {tour.isActive ? 'Active' : 'Inactive'}
//                       </span>
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
//                       <button
//                         onClick={() => handleEdit(tour)}
//                         className="text-blue-600 hover:text-blue-900 mr-3"
//                       >
//                         Edit
//                       </button>
//                       <button
//                         onClick={() => handleDelete(tour._id)}
//                         className="text-red-600 hover:text-red-900"
//                       >
//                         Delete
//                       </button>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         )}
//       </div>
//     );
//   };

//   return (
//     <div className="min-h-screen pt-20 bg-gray-50">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
//         <h1 className="text-3xl font-bold text-gray-800 mb-8">Admin Dashboard</h1>
        
//         <div className="bg-white shadow rounded-lg">
//           <div className="border-b border-gray-200">
//             <nav className="-mb-px flex">
//               <button
//                 onClick={() => setActiveTab('dashboard')}
//                 className={`py-4 px-6 border-b-2 font-medium text-sm ${activeTab === 'dashboard' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
//               >
//                 Dashboard
//               </button>
//               <button
//                 onClick={() => setActiveTab('tours')}
//                 className={`py-4 px-6 border-b-2 font-medium text-sm ${activeTab === 'tours' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
//               >
//                 Tour Management
//               </button>
//             </nav>
//           </div>
          
//           <div className="p-6">
//             {activeTab === 'dashboard' ? (
//               <div>
//                 <h2 className="text-xl font-semibold text-gray-700 mb-4">Welcome, {currentUser?.name}!</h2>
//                 <p className="text-gray-600">This is the admin panel where you can manage users, tours, and other administrative tasks.</p>
                
//                 <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
//                   <div className="bg-blue-50 p-4 rounded-lg">
//                     <h3 className="text-lg font-medium text-blue-800">User Management</h3>
//                     <p className="text-blue-600 mt-2">Manage registered users and their permissions</p>
//                   </div>
                  
//                   <div className="bg-green-50 p-4 rounded-lg">
//                     <h3 className="text-lg font-medium text-green-800">Tour Management</h3>
//                     <p className="text-green-600 mt-2">Create, edit, and manage tour packages</p>
//                   </div>
                  
//                   <div className="bg-purple-50 p-4 rounded-lg">
//                     <h3 className="text-lg font-medium text-purple-800">Bookings</h3>
//                     <p className="text-purple-600 mt-2">View and manage tour bookings</p>
//                   </div>
//                 </div>
//               </div>
//             ) : (
//               renderToursTab()
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Admin;




















// import React, { useState, useEffect } from 'react';
// import { useAuth } from '../AuthContext';

// const Admin = () => {
//   const { currentUser } = useAuth();
//   const [activeTab, setActiveTab] = useState('dashboard');
//   const [tours, setTours] = useState([]);
//   const [bookings, setBookings] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [bookingLoading, setBookingLoading] = useState(false);
//   const [formData, setFormData] = useState({
//     name: '',
//     image: '',
//     description: '',
//     duration: '',
//     price: '',
//     groupSize: '',
//     isActive: true
//   });
//   const [bookingFilters, setBookingFilters] = useState({
//     status: 'all',
//     page: 1,
//     limit: 10
//   });
//   const [bookingPagination, setBookingPagination] = useState({
//     totalPages: 1,
//     currentPage: 1,
//     total: 0
//   });
//   const [editingTour, setEditingTour] = useState(null);
//   const [message, setMessage] = useState('');

//   useEffect(() => {
//     if (activeTab === 'tours') {
//       fetchTours();
//     } else if (activeTab === 'bookings') {
//       fetchBookings();
//     }
//   }, [activeTab, bookingFilters]);

//   const fetchTours = async () => {
//     try {
//       setLoading(true);
//       const token = localStorage.getItem('token');
//       const response = await fetch('http://localhost:5000/api/admin/tours', {
//         headers: {
//           'Authorization': `Bearer ${token}`
//         }
//       });
      
//       if (response.ok) {
//         const data = await response.json();
//         setTours(data);
//       } else {
//         setMessage('Failed to fetch tours');
//       }
//     } catch (error) {
//       setMessage('Failed to fetch tours');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const fetchBookings = async () => {
//     try {
//       setBookingLoading(true);
//       const token = localStorage.getItem('token');
//       const queryParams = new URLSearchParams(bookingFilters).toString();
//       const response = await fetch(`http://localhost:5000/api/admin/bookings?${queryParams}`, {
//         headers: {
//           'Authorization': `Bearer ${token}`
//         }
//       });
      
//       if (response.ok) {
//         const data = await response.json();
//         setBookings(data.bookings);
//         setBookingPagination({
//           totalPages: data.totalPages,
//           currentPage: data.currentPage,
//           total: data.total
//         });
//       } else {
//         setMessage('Failed to fetch bookings');
//       }
//     } catch (error) {
//       setMessage('Failed to fetch bookings');
//     } finally {
//       setBookingLoading(false);
//     }
//   };

//   const handleInputChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData({
//       ...formData,
//       [name]: type === 'checkbox' ? checked : value
//     });
//   };

//   const handleBookingFilterChange = (e) => {
//     const { name, value } = e.target;
//     setBookingFilters(prev => ({
//       ...prev,
//       [name]: value,
//       page: 1 // Reset to first page when filters change
//     }));
//   };

//   const handleBookingStatusChange = async (bookingId, newStatus) => {
//     try {
//       const token = localStorage.getItem('token');
//       const response = await fetch(`http://localhost:5000/api/admin/bookings/${bookingId}`, {
//         method: 'PUT',
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${token}`
//         },
//         body: JSON.stringify({ status: newStatus })
//       });
      
//       if (response.ok) {
//         setMessage('Booking status updated successfully');
//         fetchBookings(); // Refresh the list
//       } else {
//         setMessage('Failed to update booking status');
//       }
//     } catch (error) {
//       setMessage('Failed to update booking status');
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
    
//     try {
//       setMessage('');
//       const token = localStorage.getItem('token');
//       const url = editingTour 
//         ? `http://localhost:5000/api/admin/tours/${editingTour._id}`
//         : 'http://localhost:5000/api/admin/tours';
      
//       const method = editingTour ? 'PUT' : 'POST';
      
//       const response = await fetch(url, {
//         method,
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${token}`
//         },
//         body: JSON.stringify(formData)
//       });
      
//       if (response.ok) {
//         const data = await response.json();
//         setMessage(editingTour ? 'Tour updated successfully' : 'Tour created successfully');
        
//         if (!editingTour) {
//           // Reset form after successful creation
//           setFormData({
//             name: '',
//             image: '',
//             description: '',
//             duration: '',
//             price: '',
//             groupSize: '',
//             isActive: true
//           });
//         }
        
//         setEditingTour(null);
//         fetchTours(); // Refresh the list
//       } else {
//         setMessage('Failed to save tour');
//       }
//     } catch (error) {
//       setMessage('Failed to save tour');
//     }
//   };

//   const handleEdit = (tour) => {
//     setEditingTour(tour);
//     setFormData({
//       name: tour.name,
//       image: tour.image,
//       description: tour.description,
//       duration: tour.duration,
//       price: tour.price,
//       groupSize: tour.groupSize,
//       isActive: tour.isActive
//     });
//   };

//   const handleCancelEdit = () => {
//     setEditingTour(null);
//     setFormData({
//       name: '',
//       image: '',
//       description: '',
//       duration: '',
//       price: '',
//       groupSize: '',
//       isActive: true
//     });
//   };

//   const handleDelete = async (id) => {
//     if (!window.confirm('Are you sure you want to delete this tour?')) {
//       return;
//     }
    
//     try {
//       const token = localStorage.getItem('token');
//       const response = await fetch(`http://localhost:5000/api/admin/tours/${id}`, {
//         method: 'DELETE',
//         headers: {
//           'Authorization': `Bearer ${token}`
//         }
//       });
      
//       if (response.ok) {
//         setMessage('Tour deleted successfully');
//         fetchTours(); // Refresh the list
//       } else {
//         setMessage('Failed to delete tour');
//       }
//     } catch (error) {
//       setMessage('Failed to delete tour');
//     }
//   };

//   const handleDeleteBooking = async (id) => {
//     if (!window.confirm('Are you sure you want to delete this booking?')) {
//       return;
//     }
    
//     try {
//       const token = localStorage.getItem('token');
//       const response = await fetch(`http://localhost:5000/api/admin/bookings/${id}`, {
//         method: 'DELETE',
//         headers: {
//           'Authorization': `Bearer ${token}`
//         }
//       });
      
//       if (response.ok) {
//         setMessage('Booking deleted successfully');
//         fetchBookings(); // Refresh the list
//       } else {
//         setMessage('Failed to delete booking');
//       }
//     } catch (error) {
//       setMessage('Failed to delete booking');
//     }
//   };

//   const renderToursTab = () => {
//     if (loading) {
//       return (
//         <div className="flex justify-center py-8">
//           <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
//         </div>
//       );
//     }

//     return (
//       <div>
//         <div className="mb-6">
//           <h3 className="text-lg font-medium text-gray-800 mb-4">
//             {editingTour ? 'Edit Tour' : 'Add New Tour'}
//           </h3>
          
//           <form onSubmit={handleSubmit} className="bg-gray-50 p-4 rounded-lg mb-6">
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Tour Name</label>
//                 <input
//                   type="text"
//                   name="name"
//                   value={formData.name}
//                   onChange={handleInputChange}
//                   required
//                   className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
//                 />
//               </div>
              
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
//                 <input
//                   type="url"
//                   name="image"
//                   value={formData.image}
//                   onChange={handleInputChange}
//                   required
//                   className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
//                   placeholder="https://example.com/image.jpg"
//                 />
//               </div>
//             </div>
            
//             <div className="mb-4">
//               <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
//               <textarea
//                 name="description"
//                 value={formData.description}
//                 onChange={handleInputChange}
//                 required
//                 rows="3"
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
//               ></textarea>
//             </div>
            
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Duration</label>
//                 <input
//                   type="text"
//                   name="duration"
//                   value={formData.duration}
//                   onChange={handleInputChange}
//                   required
//                   className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
//                   placeholder="e.g., 7 days"
//                 />
//               </div>
              
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Price ($)</label>
//                 <input
//                   type="number"
//                   name="price"
//                   value={formData.price}
//                   onChange={handleInputChange}
//                   required
//                   min="0"
//                   step="0.01"
//                   className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
//                 />
//               </div>
              
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Group Size</label>
//                 <input
//                   type="text"
//                   name="groupSize"
//                   value={formData.groupSize}
//                   onChange={handleInputChange}
//                   required
//                   className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
//                   placeholder="e.g., Small (max 12)"
//                 />
//               </div>
//             </div>
            
//             <div className="mb-4">
//               <label className="flex items-center">
//                 <input
//                   type="checkbox"
//                   name="isActive"
//                   checked={formData.isActive}
//                   onChange={handleInputChange}
//                   className="rounded text-blue-600 focus:ring-blue-500"
//                 />
//                 <span className="ml-2 text-sm text-gray-700">Active (visible to users)</span>
//               </label>
//             </div>
            
//             <div className="flex space-x-2">
//               <button
//                 type="submit"
//                 className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
//               >
//                 {editingTour ? 'Update Tour' : 'Add Tour'}
//               </button>
              
//               {editingTour && (
//                 <button
//                   type="button"
//                   onClick={handleCancelEdit}
//                   className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600"
//                 >
//                   Cancel
//                 </button>
//               )}
//             </div>
//           </form>
//         </div>
        
//         {message && (
//           <div className={`p-3 rounded-md mb-4 ${message.includes('success') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
//             {message}
//           </div>
//         )}
        
//         <h3 className="text-lg font-medium text-gray-800 mb-4">All Tours</h3>
        
//         {tours.length === 0 ? (
//           <p className="text-gray-600">No tours found. Add your first tour above.</p>
//         ) : (
//           <div className="overflow-x-auto">
//             <table className="min-w-full divide-y divide-gray-200">
//               <thead className="bg-gray-50">
//                 <tr>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Duration</th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
//                 </tr>
//               </thead>
//               <tbody className="bg-white divide-y divide-gray-200">
//                 {tours.map((tour) => (
//                   <tr key={tour._id}>
//                     <td className="px-6 py-4 whitespace-nowrap">
//                       <div className="flex items-center">
//                         <div className="h-10 w-10 flex-shrink-0">
//                           <img className="h-10 w-10 rounded-md object-cover" src={tour.image} alt={tour.name} />
//                         </div>
//                         <div className="ml-4">
//                           <div className="text-sm font-medium text-gray-900">{tour.name}</div>
//                         </div>
//                       </div>
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{tour.duration}</td>
//                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${tour.price}</td>
//                     <td className="px-6 py-4 whitespace-nowrap">
//                       <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${tour.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
//                         {tour.isActive ? 'Active' : 'Inactive'}
//                       </span>
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
//                       <button
//                         onClick={() => handleEdit(tour)}
//                         className="text-blue-600 hover:text-blue-900 mr-3"
//                       >
//                         Edit
//                       </button>
//                       <button
//                         onClick={() => handleDelete(tour._id)}
//                         className="text-red-600 hover:text-red-900"
//                       >
//                         Delete
//                       </button>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         )}
//       </div>
//     );
//   };

//   const renderBookingsTab = () => {
//     if (bookingLoading) {
//       return (
//         <div className="flex justify-center py-8">
//           <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
//         </div>
//       );
//     }

//     return (
//       <div>
//         <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between">
//           <h3 className="text-lg font-medium text-gray-800 mb-4 md:mb-0">Booking Management</h3>
          
//           <div className="flex space-x-2">
//             <select
//               name="status"
//               value={bookingFilters.status}
//               onChange={handleBookingFilterChange}
//               className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
//             >
//               <option value="all">All Statuses</option>
//               <option value="pending">Pending</option>
//               <option value="confirmed">Confirmed</option>
//               <option value="cancelled">Cancelled</option>
//             </select>
            
//             <select
//               name="limit"
//               value={bookingFilters.limit}
//               onChange={handleBookingFilterChange}
//               className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
//             >
//               <option value="5">5 per page</option>
//               <option value="10">10 per page</option>
//               <option value="20">20 per page</option>
//               <option value="50">50 per page</option>
//             </select>
//           </div>
//         </div>
        
//         {message && (
//           <div className={`p-3 rounded-md mb-4 ${message.includes('success') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
//             {message}
//           </div>
//         )}
        
//         {bookings.length === 0 ? (
//           <p className="text-gray-600">No bookings found.</p>
//         ) : (
//           <div>
//             <div className="overflow-x-auto">
//               <table className="min-w-full divide-y divide-gray-200">
//                 <thead className="bg-gray-50">
//                   <tr>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Destination</th>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Travel Date</th>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Travelers</th>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
//                   </tr>
//                 </thead>
//                 <tbody className="bg-white divide-y divide-gray-200">
//                   {bookings.map((booking) => (
//                     <tr key={booking._id}>
//                       <td className="px-6 py-4 whitespace-nowrap">
//                         <div>
//                           <div className="text-sm font-medium text-gray-900">{booking.name}</div>
//                           <div className="text-sm text-gray-500">{booking.email}</div>
//                           <div className="text-sm text-gray-500">{booking.phone}</div>
//                         </div>
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{booking.destination}</td>
//                       <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
//                         {new Date(booking.travelDate).toLocaleDateString()}
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{booking.travelers}</td>
//                       <td className="px-6 py-4 whitespace-nowrap">
//                         <select
//                           value={booking.status}
//                           onChange={(e) => handleBookingStatusChange(booking._id, e.target.value)}
//                           className={`text-xs font-semibold rounded-full px-2 py-1 ${booking.status === 'confirmed' ? 'bg-green-100 text-green-800' : booking.status === 'cancelled' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'}`}
//                         >
//                           <option value="pending">Pending</option>
//                           <option value="confirmed">Confirmed</option>
//                           <option value="cancelled">Cancelled</option>
//                         </select>
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
//                         <button
//                           onClick={() => handleDeleteBooking(booking._id)}
//                           className="text-red-600 hover:text-red-900"
//                         >
//                           Delete
//                         </button>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
            
//             {/* Pagination */}
//             <div className="flex items-center justify-between mt-4">
//               <div className="text-sm text-gray-700">
//                 Showing <span className="font-medium">{(bookingFilters.page - 1) * bookingFilters.limit + 1}</span> to{' '}
//                 <span className="font-medium">{Math.min(bookingFilters.page * bookingFilters.limit, bookingPagination.total)}</span> of{' '}
//                 <span className="font-medium">{bookingPagination.total}</span> results
//               </div>
              
//               <div className="flex space-x-2">
//                 <button
//                   onClick={() => setBookingFilters(prev => ({ ...prev, page: prev.page - 1 }))}
//                   disabled={bookingFilters.page === 1}
//                   className="px-3 py-1 border border-gray-300 rounded-md text-sm font-medium text-gray-700 disabled:opacity-50"
//                 >
//                   Previous
//                 </button>
                
//                 <button
//                   onClick={() => setBookingFilters(prev => ({ ...prev, page: prev.page + 1 }))}
//                   disabled={bookingFilters.page === bookingPagination.totalPages}
//                   className="px-3 py-1 border border-gray-300 rounded-md text-sm font-medium text-gray-700 disabled:opacity-50"
//                 >
//                   Next
//                 </button>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     );
//   };

//   return (
//     <div className="min-h-screen pt-20 bg-gray-50">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
//         <h1 className="text-3xl font-bold text-gray-800 mb-8">Admin Dashboard</h1>
        
//         <div className="bg-white shadow rounded-lg">
//           <div className="border-b border-gray-200">
//             <nav className="-mb-px flex">
//               <button
//                 onClick={() => setActiveTab('dashboard')}
//                 className={`py-4 px-6 border-b-2 font-medium text-sm ${activeTab === 'dashboard' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
//               >
//                 Dashboard
//               </button>
//               <button
//                 onClick={() => setActiveTab('tours')}
//                 className={`py-4 px-6 border-b-2 font-medium text-sm ${activeTab === 'tours' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
//               >
//                 Tour Management
//               </button>
//               <button
//                 onClick={() => setActiveTab('bookings')}
//                 className={`py-4 px-6 border-b-2 font-medium text-sm ${activeTab === 'bookings' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
//               >
//                 Booking Management
//               </button>
//             </nav>
//           </div>
          
//           <div className="p-6">
//             {activeTab === 'dashboard' ? (
//               <div>
//                 <h2 className="text-xl font-semibold text-gray-700 mb-4">Welcome, {currentUser?.name}!</h2>
//                 <p className="text-gray-600">This is the admin panel where you can manage users, tours, and other administrative tasks.</p>
                
//                 <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
//                   <div className="bg-blue-50 p-4 rounded-lg">
//                     <h3 className="text-lg font-medium text-blue-800">User Management</h3>
//                     <p className="text-blue-600 mt-2">Manage registered users and their permissions</p>
//                   </div>
                  
//                   <div className="bg-green-50 p-4 rounded-lg">
//                     <h3 className="text-lg font-medium text-green-800">Tour Management</h3>
//                     <p className="text-green-600 mt-2">Create, edit, and manage tour packages</p>
//                   </div>
                  
//                   <div className="bg-purple-50 p-4 rounded-lg">
//                     <h3 className="text-lg font-medium text-purple-800">Bookings</h3>
//                     <p className="text-purple-600 mt-2">View and manage tour bookings</p>
//                   </div>
//                 </div>
//               </div>
//             ) : activeTab === 'tours' ? (
//               renderToursTab()
//             ) : (
//               renderBookingsTab()
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Admin;


























import React, { useState, useEffect } from 'react';
import { useAuth } from '../AuthContext';

const Admin = () => {
  const { currentUser } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [tours, setTours] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [userLoading, setUserLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    image: '',
    description: '',
    duration: '',
    price: '',
    groupSize: '',
    isActive: true
  });
  const [bookingFilters, setBookingFilters] = useState({
    status: 'all',
    page: 1,
    limit: 10
  });
  const [userFilters, setUserFilters] = useState({
    role: 'all',
    page: 1,
    limit: 10
  });
  const [bookingPagination, setBookingPagination] = useState({
    totalPages: 1,
    currentPage: 1,
    total: 0
  });
  const [userPagination, setUserPagination] = useState({
    totalPages: 1,
    currentPage: 1,
    total: 0
  });
  const [editingTour, setEditingTour] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (activeTab === 'tours') {
      fetchTours();
    } else if (activeTab === 'bookings') {
      fetchBookings();
    } else if (activeTab === 'users') {
      fetchUsers();
    }
  }, [activeTab, bookingFilters, userFilters]);

  const fetchTours = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/admin/tours', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        setTours(data);
      } else {
        setMessage('Failed to fetch tours');
      }
    } catch (error) {
      setMessage('Failed to fetch tours');
    } finally {
      setLoading(false);
    }
  };

  const fetchBookings = async () => {
    try {
      setBookingLoading(true);
      const token = localStorage.getItem('token');
      const queryParams = new URLSearchParams(bookingFilters).toString();
      const response = await fetch(`http://localhost:5000/api/admin/bookings?${queryParams}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        setBookings(data.bookings);
        setBookingPagination({
          totalPages: data.totalPages,
          currentPage: data.currentPage,
          total: data.total
        });
      } else {
        setMessage('Failed to fetch bookings');
      }
    } catch (error) {
      setMessage('Failed to fetch bookings');
    } finally {
      setBookingLoading(false);
    }
  };

  const fetchUsers = async () => {
    try {
      setUserLoading(true);
      const token = localStorage.getItem('token');
      const queryParams = new URLSearchParams(userFilters).toString();
      const response = await fetch(`http://localhost:5000/api/admin/users?${queryParams}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        setUsers(data.users);
        setUserPagination({
          totalPages: data.totalPages,
          currentPage: data.currentPage,
          total: data.total
        });
      } else {
        setMessage('Failed to fetch users');
      }
    } catch (error) {
      setMessage('Failed to fetch users');
    } finally {
      setUserLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleBookingFilterChange = (e) => {
    const { name, value } = e.target;
    setBookingFilters(prev => ({
      ...prev,
      [name]: value,
      page: 1 // Reset to first page when filters change
    }));
  };

  const handleUserFilterChange = (e) => {
    const { name, value } = e.target;
    setUserFilters(prev => ({
      ...prev,
      [name]: value,
      page: 1 // Reset to first page when filters change
    }));
  };

  const handleBookingStatusChange = async (bookingId, newStatus) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/api/admin/bookings/${bookingId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status: newStatus })
      });
      
      if (response.ok) {
        setMessage('Booking status updated successfully');
        fetchBookings(); // Refresh the list
      } else {
        setMessage('Failed to update booking status');
      }
    } catch (error) {
      setMessage('Failed to update booking status');
    }
  };

  const handleUserRoleChange = async (userId, newRole) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/api/admin/users/${userId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ role: newRole })
      });
      
      if (response.ok) {
        setMessage('User role updated successfully');
        fetchUsers(); // Refresh the list
      } else {
        setMessage('Failed to update user role');
      }
    } catch (error) {
      setMessage('Failed to update user role');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      setMessage('');
      const token = localStorage.getItem('token');
      const url = editingTour 
        ? `http://localhost:5000/api/admin/tours/${editingTour._id}`
        : 'http://localhost:5000/api/admin/tours';
      
      const method = editingTour ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });
      
      if (response.ok) {
        const data = await response.json();
        setMessage(editingTour ? 'Tour updated successfully' : 'Tour created successfully');
        
        if (!editingTour) {
          // Reset form after successful creation
          setFormData({
            name: '',
            image: '',
            description: '',
            duration: '',
            price: '',
            groupSize: '',
            isActive: true
          });
        }
        
        setEditingTour(null);
        fetchTours(); // Refresh the list
      } else {
        setMessage('Failed to save tour');
      }
    } catch (error) {
      setMessage('Failed to save tour');
    }
  };

  const handleEdit = (tour) => {
    setEditingTour(tour);
    setFormData({
      name: tour.name,
      image: tour.image,
      description: tour.description,
      duration: tour.duration,
      price: tour.price,
      groupSize: tour.groupSize,
      isActive: tour.isActive
    });
  };

  const handleCancelEdit = () => {
    setEditingTour(null);
    setFormData({
      name: '',
      image: '',
      description: '',
      duration: '',
      price: '',
      groupSize: '',
      isActive: true
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this tour?')) {
      return;
    }
    
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/api/admin/tours/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.ok) {
        setMessage('Tour deleted successfully');
        fetchTours(); // Refresh the list
      } else {
        setMessage('Failed to delete tour');
      }
    } catch (error) {
      setMessage('Failed to delete tour');
    }
  };

  const handleDeleteBooking = async (id) => {
    if (!window.confirm('Are you sure you want to delete this booking?')) {
      return;
    }
    
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/api/admin/bookings/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.ok) {
        setMessage('Booking deleted successfully');
        fetchBookings(); // Refresh the list
      } else {
        setMessage('Failed to delete booking');
      }
    } catch (error) {
      setMessage('Failed to delete booking');
    }
  };

  const handleDeleteUser = async (id) => {
    if (!window.confirm('Are you sure you want to delete this user?')) {
      return;
    }
    
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/api/admin/users/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.ok) {
        setMessage('User deleted successfully');
        fetchUsers(); // Refresh the list
      } else {
        setMessage('Failed to delete user');
      }
    } catch (error) {
      setMessage('Failed to delete user');
    }
  };

  const renderToursTab = () => {
    if (loading) {
      return (
        <div className="flex justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      );
    }

    return (
      <div>
        <div className="mb-6">
          <h3 className="text-lg font-medium text-gray-800 mb-4">
            {editingTour ? 'Edit Tour' : 'Add New Tour'}
          </h3>
          
          <form onSubmit={handleSubmit} className="bg-gray-50 p-4 rounded-lg mb-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tour Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
                <input
                  type="url"
                  name="image"
                  value={formData.image}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  placeholder="https://example.com/image.jpg"
                />
              </div>
            </div>
            
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                required
                rows="3"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              ></textarea>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Duration</label>
                <input
                  type="text"
                  name="duration"
                  value={formData.duration}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  placeholder="e.g., 7 days"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Price ($)</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  required
                  min="0"
                  step="0.01"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Group Size</label>
                <input
                  type="text"
                  name="groupSize"
                  value={formData.groupSize}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  placeholder="e.g., Small (max 12)"
                />
              </div>
            </div>
            
            <div className="mb-4">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  name="isActive"
                  checked={formData.isActive}
                  onChange={handleInputChange}
                  className="rounded text-blue-600 focus:ring-blue-500"
                />
                <span className="ml-2 text-sm text-gray-700">Active (visible to users)</span>
              </label>
            </div>
            
            <div className="flex space-x-2">
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                {editingTour ? 'Update Tour' : 'Add Tour'}
              </button>
              
              {editingTour && (
                <button
                  type="button"
                  onClick={handleCancelEdit}
                  className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>
        
        {message && (
          <div className={`p-3 rounded-md mb-4 ${message.includes('success') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
            {message}
          </div>
        )}
        
        <h3 className="text-lg font-medium text-gray-800 mb-4">All Tours</h3>
        
        {tours.length === 0 ? (
          <p className="text-gray-600">No tours found. Add your first tour above.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Duration</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {tours.map((tour) => (
                  <tr key={tour._id}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="h-10 w-10 flex-shrink-0">
                          <img className="h-10 w-10 rounded-md object-cover" src={tour.image} alt={tour.name} />
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">{tour.name}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{tour.duration}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${tour.price}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${tour.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                        {tour.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button
                        onClick={() => handleEdit(tour)}
                        className="text-blue-600 hover:text-blue-900 mr-3"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(tour._id)}
                        className="text-red-600 hover:text-red-900"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    );
  };

  const renderBookingsTab = () => {
    if (bookingLoading) {
      return (
        <div className="flex justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      );
    }

    return (
      <div>
        <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between">
          <h3 className="text-lg font-medium text-gray-800 mb-4 md:mb-0">Booking Management</h3>
          
          <div className="flex space-x-2">
            <select
              name="status"
              value={bookingFilters.status}
              onChange={handleBookingFilterChange}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="cancelled">Cancelled</option>
            </select>
            
            <select
              name="limit"
              value={bookingFilters.limit}
              onChange={handleBookingFilterChange}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="5">5 per page</option>
              <option value="10">10 per page</option>
              <option value="20">20 per page</option>
              <option value="50">50 per page</option>
            </select>
          </div>
        </div>
        
        {message && (
          <div className={`p-3 rounded-md mb-4 ${message.includes('success') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
            {message}
          </div>
        )}
        
        {bookings.length === 0 ? (
          <p className="text-gray-600">No bookings found.</p>
        ) : (
          <div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Destination</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Travel Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Travelers</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {bookings.map((booking) => (
                    <tr key={booking._id}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm font-medium text-gray-900">{booking.name}</div>
                          <div className="text-sm text-gray-500">{booking.email}</div>
                          <div className="text-sm text-gray-500">{booking.phone}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{booking.destination}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {new Date(booking.travelDate).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{booking.travelers}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <select
                          value={booking.status}
                          onChange={(e) => handleBookingStatusChange(booking._id, e.target.value)}
                          className={`text-xs font-semibold rounded-full px-2 py-1 ${booking.status === 'confirmed' ? 'bg-green-100 text-green-800' : booking.status === 'cancelled' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'}`}
                        >
                          <option value="pending">Pending</option>
                          <option value="confirmed">Confirmed</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <button
                          onClick={() => handleDeleteBooking(booking._id)}
                          className="text-red-600 hover:text-red-900"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            {/* Pagination */}
            <div className="flex items-center justify-between mt-4">
              <div className="text-sm text-gray-700">
                Showing <span className="font-medium">{(bookingFilters.page - 1) * bookingFilters.limit + 1}</span> to{' '}
                <span className="font-medium">{Math.min(bookingFilters.page * bookingFilters.limit, bookingPagination.total)}</span> of{' '}
                <span className="font-medium">{bookingPagination.total}</span> results
              </div>
              
              <div className="flex space-x-2">
                <button
                  onClick={() => setBookingFilters(prev => ({ ...prev, page: prev.page - 1 }))}
                  disabled={bookingFilters.page === 1}
                  className="px-3 py-1 border border-gray-300 rounded-md text-sm font-medium text-gray-700 disabled:opacity-50"
                >
                  Previous
                </button>
                
                <button
                  onClick={() => setBookingFilters(prev => ({ ...prev, page: prev.page + 1 }))}
                  disabled={bookingFilters.page === bookingPagination.totalPages}
                  className="px-3 py-1 border border-gray-300 rounded-md text-sm font-medium text-gray-700 disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderUsersTab = () => {
    if (userLoading) {
      return (
        <div className="flex justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      );
    }

    return (
      <div>
        <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between">
          <h3 className="text-lg font-medium text-gray-800 mb-4 md:mb-0">User Management</h3>
          
          <div className="flex space-x-2">
            <select
              name="role"
              value={userFilters.role}
              onChange={handleUserFilterChange}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">All Roles</option>
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
            
            <select
              name="limit"
              value={userFilters.limit}
              onChange={handleUserFilterChange}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="5">5 per page</option>
              <option value="10">10 per page</option>
              <option value="20">20 per page</option>
              <option value="50">50 per page</option>
            </select>
          </div>
        </div>
        
        {message && (
          <div className={`p-3 rounded-md mb-4 ${message.includes('success') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
            {message}
          </div>
        )}
        
        {users.length === 0 ? (
          <p className="text-gray-600">No users found.</p>
        ) : (
          <div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Joined</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {users.map((user) => (
                    <tr key={user._id}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="h-10 w-10 flex-shrink-0">
                            <img 
                              className="h-10 w-10 rounded-full object-cover" 
                              src={user.avatar || `https://ui-avatars.com/api/?name=${user.name}&background=random`} 
                              alt={user.name} 
                            />
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">{user.name}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.email}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <select
                          value={user.role}
                          onChange={(e) => handleUserRoleChange(user._id, e.target.value)}
                          className={`text-xs font-semibold rounded-full px-2 py-1 ${user.role === 'admin' ? 'bg-purple-100 text-purple-800' : 'bg-blue-100 text-blue-800'}`}
                        >
                          <option value="user">User</option>
                          <option value="admin">Admin</option>
                        </select>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {new Date(user.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${user.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                          {user.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <button
                          onClick={() => handleDeleteUser(user._id)}
                          className="text-red-600 hover:text-red-900"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            {/* Pagination */}
            <div className="flex items-center justify-between mt-4">
              <div className="text-sm text-gray-700">
                Showing <span className="font-medium">{(userFilters.page - 1) * userFilters.limit + 1}</span> to{' '}
                <span className="font-medium">{Math.min(userFilters.page * userFilters.limit, userPagination.total)}</span> of{' '}
                <span className="font-medium">{userPagination.total}</span> results
              </div>
              
              <div className="flex space-x-2">
                <button
                  onClick={() => setUserFilters(prev => ({ ...prev, page: prev.page - 1 }))}
                  disabled={userFilters.page === 1}
                  className="px-3 py-1 border border-gray-300 rounded-md text-sm font-medium text-gray-700 disabled:opacity-50"
                >
                  Previous
                </button>
                
                <button
                  onClick={() => setUserFilters(prev => ({ ...prev, page: prev.page + 1 }))}
                  disabled={userFilters.page === userPagination.totalPages}
                  className="px-3 py-1 border border-gray-300 rounded-md text-sm font-medium text-gray-700 disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen pt-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Admin Dashboard</h1>
        
        <div className="bg-white shadow rounded-lg">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex">
              <button
                onClick={() => setActiveTab('dashboard')}
                className={`py-4 px-6 border-b-2 font-medium text-sm ${activeTab === 'dashboard' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
              >
                Dashboard
              </button>
              <button
                onClick={() => setActiveTab('tours')}
                className={`py-4 px-6 border-b-2 font-medium text-sm ${activeTab === 'tours' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
              >
                Tour Management
              </button>
              <button
                onClick={() => setActiveTab('bookings')}
                className={`py-4 px-6 border-b-2 font-medium text-sm ${activeTab === 'bookings' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
              >
                Booking Management
              </button>
              <button
                onClick={() => setActiveTab('users')}
                className={`py-4 px-6 border-b-2 font-medium text-sm ${activeTab === 'users' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
              >
                User Management
              </button>
            </nav>
          </div>
          
          <div className="p-6">
            {activeTab === 'dashboard' ? (
              <div>
                <h2 className="text-xl font-semibold text-gray-700 mb-4">Welcome, {currentUser?.name}!</h2>
                <p className="text-gray-600">This is the admin panel where you can manage users, tours, and other administrative tasks.</p>
                
                <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h3 className="text-lg font-medium text-blue-800">User Management</h3>
                    <p className="text-blue-600 mt-2">Manage registered users and their permissions</p>
                  </div>
                  
                  <div className="bg-green-50 p-4 rounded-lg">
                    <h3 className="text-lg font-medium text-green-800">Tour Management</h3>
                    <p className="text-green-600 mt-2">Create, edit, and manage tour packages</p>
                  </div>
                  
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <h3 className="text-lg font-medium text-purple-800">Bookings</h3>
                    <p className="text-purple-600 mt-2">View and manage tour bookings</p>
                  </div>
                </div>
              </div>
            ) : activeTab === 'tours' ? (
              renderToursTab()
            ) : activeTab === 'bookings' ? (
              renderBookingsTab()
            ) : (
              renderUsersTab()
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;