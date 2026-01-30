// import React from 'react'

// import imgUrl from '../../Component/Images/image.png'

// import { Col, Dropdown, DropdownButton, Row } from 'react-bootstrap'

// const Dropdown1 = () => {
// //   [ src\Component\Images\image.png
// //   {Dropdown, DropdownButton}
// // ]
 
//   return (
    
//     <>
//     <Row className='align-items-center justify-content-center mt-5'>
//       <Col>
//    <Dropdown drop="down-center">



//       <Dropdown.Toggle variant="light"
//        id="dropdown-basic" 
//        className="d-flex align-items-center gap-2"
//        bsPrefix=' ' >
//        <img
//   src={imgUrl}
//   alt="avatar"
//   width={40}
//   height={40}
//   style={{ borderRadius: "50%" }}
// />
 
//       </Dropdown.Toggle>

//       <Dropdown.Menu>
//         <Dropdown.Item href="#/action-1">Action</Dropdown.Item>
//         <Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
//         <Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
//         <Dropdown.Item href="#/action-4">Mohd Mohsin Raza</Dropdown.Item>
//         <Dropdown.Divider />
//         <Dropdown.Item href="#/action-5">Logout</Dropdown.Item>
//       </Dropdown.Menu>
      
//     </Dropdown>
//     </Col>
//     </Row>
//     <br />
//     <Row className='align-items-center justify-content-center mt-5'>
//     <DropdownButton id="dropdown-basic-button" title="Dropdown button"  drop="down-center">


//       <Dropdown.Item href="#/action-1">Action</Dropdown.Item>
//       <Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
//       <Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
      
//     </DropdownButton>
//     </Row>
//     </>
//   )
// }

// export default Dropdown1

import React from 'react';
import { Dropdown, ButtonGroup, Image } from 'react-bootstrap';

const profileMenuItems = [
    { icon: '🎨', label: 'Dashboard', href: '#' },
    { icon: '🔔', label: 'Notification', href: '#' },
    { icon: '⚙', label: 'Settings', href: '#' },
    { icon: '🚪', label: 'Logout', href: '#' }
];

// Custom Toggle for Avatar Dropdown
const AvatarToggle = React.forwardRef(({ children, onClick }, ref) => (
    <a
        href="#"
        ref={ref}
        onClick={(e) => {
            e.preventDefault();
            onClick(e);
        }}
        className="dropdown-avatar-btn"
    >
        {children}
    </a>
));

const RBDropdowns = () => {
    return (
        <div className="dropdowns-wrapper">
            {[1, 2].map((row) => (
                <div className="dropdowns-row" key={row}>

                    {/* Primary Dropdown */}
                    <Dropdown as={ButtonGroup}>
                        <Dropdown.Toggle
                            variant="primary"
                            id={`dropdown-primary-${row}`}
                            className="dropdown-toggle-btn"
                        >
                            <span className="dropdown-icon">👤</span> Profile
                        </Dropdown.Toggle>

                        <Dropdown.Menu>
                            {profileMenuItems.map((item, index) => (
                                <Dropdown.Item key={index} href={item.href}>
                                    <span className="item-icon">{item.icon}</span> {item.label}
                                </Dropdown.Item>
                            ))}
                        </Dropdown.Menu>
                    </Dropdown>

                    {/* Outline Dropdown */}
                    <Dropdown as={ButtonGroup}>
                        <Dropdown.Toggle
                            variant="outline-primary"
                            id={`dropdown-outline-${row}`}
                            className="dropdown-toggle-btn-outline"
                        >
                            <span className="dropdown-icon">👤</span> Profile
                        </Dropdown.Toggle>

                        <Dropdown.Menu>
                            {profileMenuItems.map((item, index) => (
                                <Dropdown.Item key={index} href={item.href}>
                                    <span className="item-icon">{item.icon}</span> {item.label}
                                </Dropdown.Item>
                            ))}
                        </Dropdown.Menu>
                    </Dropdown>

                    {/* Avatar Dropdown */}
                    <Dropdown as={ButtonGroup}>
                        <Dropdown.Toggle
                            as={AvatarToggle}
                            id={`dropdown-avatar-${row}`}
                        >
                            <Image
                                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDtxFrKu1E0YxQXhTKH9cpeR2zcWKX1ULJgQ&s" width={40 } height={40}
                                alt="Profile"
                                roundedCircle
                                className="avatar-image mb-2"
                            />
                        </Dropdown.Toggle>

                        <Dropdown.Menu>
                            {profileMenuItems.map((item, index) => (
                                <Dropdown.Item key={index} href={item.href}>
                                    <span className="item-icon">{item.icon}</span> {item.label}
                                </Dropdown.Item>
                            ))}
                        </Dropdown.Menu>
                    </Dropdown>

                </div>
            ))}
        </div>
    );
};

export default RBDropdowns;
