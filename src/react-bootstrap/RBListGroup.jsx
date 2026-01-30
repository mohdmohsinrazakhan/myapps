import React from 'react'
import { ListGroup } from 'react-bootstrap';
import { Facebook, Instagram, Linkedin, Twitter, Youtube } from 'react-bootstrap-icons'

const RBListGroup = () => {
    const listgr = [
        {icon: <Facebook/> , label: 'Facebook', value: '20%' },
        {icon: <Instagram/> , label: 'Instagram', value: '20%' },
        {icon: <Youtube/> , label: 'Youtube', value: '20%' },
        {icon: <Twitter/> , label: 'Twitter', value: '20%' },
        {icon: <Linkedin/> , label: 'Linkedin', value: '20%' }

    ];


  return (
    
        <div className="p-3 border rounded shadow-sm" style={{ width: "250px" }}>
      <h5 className="mb-3">Social Media Traffic</h5>
      <ListGroup variant='flush'>
        {listgr.map((item, index) => (
            

          <ListGroup.Item
          key={index}
          className="d-flex justify-content-between align-items-center"
          >
            <span className="d-flex align-items-center gap-2">
              {item.icon}
              {item.label}
            </span>
            <span>{item.value}</span>
            </ListGroup.Item>
      

        ))}



      </ListGroup>
      

      
    </div>
  )
}

export default RBListGroup
