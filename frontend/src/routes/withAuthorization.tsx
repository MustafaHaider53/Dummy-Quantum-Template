// import { Navigate } from "react-router-dom"; // for react-router v6

// const withAuthorization = (WrappedComponent, allowedRoles = []) => {
//   return function AuthorizedComponent(props) {
//     // Example user object from props or global state (e.g., Redux or context)
//     const user = props.user || { role: "guest" }; // fallback role

//     if (!allowedRoles.includes(user.role)) {
//       // Redirect or show an unauthorized message
//       return <Navigate to="/unauthorized" replace />;
//     }

//     // Authorized, render the component
//     return <WrappedComponent {...props} />;
//   };
// };

// export default withAuthorization;

// // // SomePage.jsx
// // import React from "react";
// // import withAuthorization from "./withAuthorization";

// // const AdminPage = () => {
// //   return <h1>Admin Dashboard</h1>;
// // };

// // // Only users with 'admin' role can access
// // export default withAuthorization(AdminPage, ["admin"]);
