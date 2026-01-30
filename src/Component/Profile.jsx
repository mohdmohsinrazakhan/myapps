
import react from 'react';

function profile() {
    const {imgUrl = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6SGvshARHJ5GYSH_Kig8-cYNw5rO3nWn7mA&s"} = {};
    return (
       
        <div className="profile-Car
        d mt-4">
            <table>
                <tbody>
                    <tr>
                        <td rowSpan="3">
                            <img    
                             src={imgUrl}
                             width="100px"
                             height="100px"
                             borderRadius="110%"
                             
                                alt="profile"
                            />
                        </td>
                        <td><strong>Name</strong></td>
                        <td>Mohd Mohsin Raza</td>

                        </tr>
                        <tr>
                            <td><strong>Email</strong></td>
                            <td>mohdmohsinraza@gmail.com</td>
                        </tr>
                        <tr>
                            <td><strong>Phone</strong></td>
                            <td>+91 9058523377</td>
                        </tr>
                </tbody>
            </table>
        </div>
    );
}
export default profile;