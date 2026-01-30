import React from 'react'
import { BlogPostData } from '../../data/BlogData'
import { Card, Col } from 'react-bootstrap'
import { Link, NavLink } from 'react-router-dom'

const Blogs = () => {
  return (
    <div>
        { BlogPostData.map((item,index) => {
            return (
                <Col key={index} md={20} className="p-3"  > 
                    <Card>
                        <Card.Body>
                            <h3>{item.title}</h3>
                            <NavLink to={`/blogsd/${item.slug}`}>Read</NavLink>
                        </Card.Body>
                    </Card>

                </Col>
            )
        })

        
    }
  
      
    </div>
  )
}

export default Blogs
