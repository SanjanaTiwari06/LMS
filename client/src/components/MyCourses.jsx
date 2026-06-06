// /* eslint-disable no-unused-vars */
// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";

// function MyCoursesPage() {
//   const [courses, setCourses] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   const fetchMyCourses = async () => {
//     try {
//       const res = await fetch("http://localhost:4000/api/booking", {
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem("token")}`,
//         },
//       });

//       const data = await res.json();
//       console.log("BOOKINGS:", data);

//       // 🔥 booking → course convert
//       const extractedCourses =
//         data?.bookings?.map((b) => ({
//           _id: b.course, // courseId
//           title: b.courseName,
//           price: b.price,
//         })) || [];

//       setCourses(extractedCourses);
//     } catch (err) {
//       console.log(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchMyCourses();
//   }, []);

//   if (loading) return <h2 style={{ textAlign: "center" }}>Loading...</h2>;

//   return (
//     <div className="mycourses-page">
//       <h1>My Courses</h1>

//       <div className="course-wrapper">
//         {courses.length === 0 ? (
//           <p>No enrolled courses</p>
//         ) : (
//           courses.map((course) => (
//             <div
//               key={course._id}
//               className="course-card"
//               onClick={() => navigate(`/courses/${course._id}`)}
//             >
//               <div className="img-placeholder">📚</div>

//               <h3>{course.title}</h3>

//               <p>₹ {course.price === 0 ? "Free" : course.price}</p>

//               <button
//                 onClick={(e) => {
//                   e.stopPropagation();
//                   navigate(`/courses/${course._id}`);
//                 }}
//               >
//                 Start Learning ▶
//               </button>
//             </div>
//           ))
//         )}
//       </div>
//     </div>
//   );
// }

// export default MyCoursesPage;

import React from 'react'

function MyCourses() {
  return (
    <div>MyCourses</div>
  )
}

export default MyCourses





