import React from 'react';

const Avatar = ({ 
  imgUrl = "data:image/jpeg;base64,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"
}) => {
  return (
    <img 
      src={imgUrl} 
      width="100px" 
      height="100px" 
      style={{ borderRadius: "8px", objectFit: "cover" }} 
    />
  );
};

const DynamicProfile = (props) => {
  const {
    name = "YOUR NAME",
    imgUrl = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6SGvshARHJ5GYSH_Kig8-cYNw5rO3nWn7mA&s",
    email = "myemail@gmail.com",
    Mob = "Your phone number",
  } = props;

  return (
    <div>
      <table border={3}>
        <tbody>
          <tr>
            <td rowSpan={3} colSpan={3}>
              <Avatar imgUrl={imgUrl} />
            </td>

            <td className="fw-bold">Name2</td>
            <td>{name}</td>
          </tr>

          <tr>
            <td className="fw-bold">Email</td>
            <td>{email}</td>
          </tr>

          <tr>
            <td className="fw-bold">Phone</td>
            <td>{Mob}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};
//      
// export const Avatar = ({imgUrl= "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6SGvshARHJ5GYSH_Kig8-cYNw5rO3nWn7mA&s" }) => {
//   return <img src={imgUrl} width="100px" height={"100px"}/>
// }


// Avatar Component
// const Avatar = ({
//   imgUrl = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6SGvshARHJ5GYSH_Kig8-cYNw5rO3nWn7mA&s"
// }) => {
//   return (
//     <img
//       src={imgUrl}
//       width="100px"
//       height="100px"
//       style={{ borderRadius: "8px", objectFit: "cover" }}
//       alt="profile"
//     />
//   );
// };


export default DynamicProfile;



// const Avatar = (props) => {
//   const {
//     name = 'YOUR NAME',
//     imgUrl = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6SGvshARHJ5GYSH_Kig8-cYNw5rO3nWn7mA&s";
//    email = 'myemail@gmail.com'
//    mob = 'Your phone number'
//   } = props  
//   return(
//     <div >
//       <table border={3}>
//         <tr>
//           <td rowSpan={3} colSpan={3}>
//             <Avatar imgUrl={imgUrl} />


//           </td>
//           <td className="fw-bold">Name</td>
//           <td>{name}</td>
//         </tr>
//         <tr>
//           <td className="fw-bold">Email

//           </td>
//           <td>{email}</td>
//         </tr>
//         <tr>
//           <td className="fw-bold"></td>
//           <td>{mob}</td>
//         </tr>

//       </table>
//     </div>
//   )
// }
//  const Avatar = ({ imgUrl = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6SGvshARHJ5GYSH_Kig8-cYNw5rO3nWn7mA&s"

//  <img src={imgUrl} width="100px" height="100"})
//  style = {{ borderRadius: "8px" objectFit: "cover"}}
//  />
 


 
  
//   const finalImage =
//     image ||
//     "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6SGvshARHJ5GYSH_Kig8-cYNw5rO3nWn7mA&s";
//   const finalName = name || "Mohd Mohsin Raza";
//     const finalEmail = email || "mohsinkhan@gmail.com"
//     const finalPhone = phone || "+91 905-8523-377"
//   return (
//     <div className="profile-card-one-container-box-box-box">

      
//       <div className="profile-Avatar">
//         <Avatar image alt name={finalName} size="100px"  email={finalEmail}/>
//       </div>

      
//       <table border="3" className="profile-table">
//         <tbody border="3">
//           <tr>
//             <td rowSpan={3} calspam="4">
//               <img
//                 src={finalImage}
//                 alt={name}
//                 width="80px"
//                 height="80px"
//                 style={{ borderRadius: "8px", objectFit: "cover" }}
//               />
//             </td>

//             <td className="label">Name</td>
//             <td className="value">{finalName}</td>
//           </tr>

//           <tr>
//             <td className="label">Email</td>
//             <td className="value">{finalEmail}</td>
//           </tr>

//           <tr>
//             <td className="label">Phone</td>
//             <td className="value">{finalPhone}</td>
//           </tr>
//         </tbody>
//       </table>
//     </div>
//   );
// }
// export default ProfileOne



// // function Avatar  ({name, email, phone, image})  {
// //     const ProfileOne = () => {}
    
// //     const {imageUrl = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6SGvshARHJ5GYSH_Kig8-cYNw5rO3nWn7mA&s"} = {};
// //      {image ="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgUZAtXQetqrLS8xgsHFig_HS03grXRN5iYg&s"}; 

    
// //   return (
    
// //     <div className="profile-card">
// //         <div className="profile-Avatar">
// //             <Avatar image={image}  alt={name} size="100px"/>
// //         </div>

// //         <table className="profile-table">
// //             <tbody>
// //                 <tr>
// //                     <td rowSpan={4} image= {imageurl1} ></td>
// //                     <td className="label">Name </td>
// //                     <td className="value">{name}</td>
// //                 </tr>
// //                  <tr>
// //                     <td className="label"> Email</td>
// //                     <td className="value">{email}</td>
// //                 </tr>
// //                  <tr>
// //                     <td className="label">Phone </td>
// //                     <td className="value">{phone}</td>
// //                 </tr>
// //             </tbody>


// //         </table>

      
// //     </div>
// //   )
// // }

// // export default ProfileOne
