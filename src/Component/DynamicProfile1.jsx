import React from 'react'

const DynamicProfile1 = ({name,img,email ,phone}) => {
  return (

    <div>
        <h1>DYNAMIC PROFILE</h1>
        <table>
            <tbody>
                <tr>
                    <td colSan ={3} rowSpan={3}>
                        <img src={img} alt="" height="200"/>


                    </td>
                    <td className="fw-bold">Name</td>
                    <td>{name}</td>
                </tr>
                <tr>
                    <td className="fw-bold">Email

                    </td>
                    <td>{email}</td>

                </tr>
                <tr>
                    <td className="fw-bold"></td>
                    <td>{phone}</td>
                </tr>
            </tbody>
        </table>
        <img src={img} height="200"/>
    </div>
  )
}

export default DynamicProfile1
