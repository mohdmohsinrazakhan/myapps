import React from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { BlogPostData } from '../../data/BlogData'
import { Badge, Image } from 'react-bootstrap'

const BlogDetails = () => {
    const {pathname} = useLocation();
    const param = useParams()
    const blogDetails = BlogPostData.filter((post) => post.slug === param.slug) [0];
    // const blogDetails = BlogPostData.filter((post) => post.id === parseInt(param.id)) [0];
    
  return (
    <div>
        <h3>BlogDetails</h3><br />
        pathname: {pathname} <br />
        <pre>{JSON.stringify(param, null, 2)}</pre>

        <Link to="/blogs">Back to Blogs</Link>
        <hr />
        <Image src="https://cdn.dummyjson.com/product-images/groceries/cucumber/1.webp" width={100} /><br />
        {/* {typeof param.id} */}

            <h1>{blogDetails?.title}</h1>
            <p>{blogDetails?.body}</p>
            {blogDetails?.tags?.map((tag,index) => {
                <Badge key={index} pill className="me-2">{tag}</Badge>
            })}
      
    </div>
  )
}

export default BlogDetails
