import React from 'react'
import {Routes,Route, Navigate} from "react-router-dom";

import RootLayout from "../layouts/RootLayout";
import TodoList from "../Component/TodoList";
import Profile1 from "../Component/Profile1";
import Counter1 from "../Component/Counter1";
import Counter2 from "../Component/Counter2";
import TodoApp from "../Component/TodoApp";
import Home from "../Component/Home";
import Bootstraps1 from '../react-bootstrap/Bootstraps1';
import RBGrid from '../react-bootstrap/RBGrid';
import RBBadges from '../react-bootstrap/RBBadges';
import ReactBadg from '../react-bootstrap/ReactBadg';
import RBBreadcrumb from '../react-bootstrap/RBBreadcrumb';
import RBButton from '../react-bootstrap/RBButton';
import RBListGroup from '../react-bootstrap/RBListGroup';
import RBPagination from '../react-bootstrap/RBPagination';
import Dropdown1 from '../react-bootstrap/interective/Dropdown1';
import Modal1 from '../react-bootstrap/interective/Modal1';
import FormControl from '../Component/form/FormControl';
import RBFormContr from '../Component/form/RBFormContr';
import FormikForm from '../Component/form/FormikForm';
 import RHBasicForm from '../Component/form/RHBasicForm';

import Progressbar from '../react-bootstrap/Progressbar1';
import NotFoundErr from '../Component/NotFound404';
import RHFYup from '../Component/form/RHFYup';
import StateManagement from '../Component/StateManagement';
import Product from '../Component/pages/Product';
import WishList from '../Component/pages/WishList';
import BlogDetails from '../Component/pages/blog/BlogDetails';
import Blogs from '../Component/pages/blog/Blogs';
import NavigateHook from '../Component/pages/blog/NavigateHook';
import NavigatePage from '../Component/pages/blog/NavigatePage';
import NotFound404 from '../Component/NotFound404';
import LoginDetail from '../Component/pages/LoginDetail';
import AuthLayout from '../layouts/AuthLayout';
import ProtectedRoute from '../utils/ProtectedRoute';
import CartList from '../Component/pages/CartList';
import UseRefHook from '../Component/pages/hooks/UseRefHook';
import UseEffectHook from '../Component/pages/hooks/UseEffectHook';
import UseMemoHook from '../Component/pages/hooks/UseMemoHook';
// import WishList from '../Component/pages/WishList';
//import RBAccordion from '../react-bootstrap/interective/RBAccordion';
//import Progressbar from '../react-bootstrap/Progressbar';
//import NonInteractiveComponent from '../react-bootstrap/interective/NonInteractiveComponent';
//import { ArrowRight } from 'react-bootstrap-icons';
//import ReactBadg from '../react-bootstrap/ReactBadg';
// import RBBadges from '../react-bootstrap/RBBadges';

const DeclarativeMode = () => {
  return (
    <>
    <div className="container">
      

    <div className="row min-vh-100">

    
  {/* <ArrowRight/> */}
    <Routes >
      <Route path="*"  element={<Navigate to="/404" />} />
        <Route path="/404" element={<NotFound404 />} />
        <Route path="/auth" element={<AuthLayout />} />

        <Route element={<RootLayout />}>ProtectedRoute
              <Route path="/" element={<Home />} />
               {/* <Route path ="*" element= {<Navigate to="/404"/>} />
            <Route path="404" element={<NotFound404  />} />
            <Route path="notfound404" element={<NavigatePage  />} />
            
       <Route element={<RootLayout />}>
       <Route path="/" element={<Home/>}/> */}

            
            {/* <Route index element={<Home/>}/> */}

            {/* <Route path="noninteractivecomponent" element={< NonInteractiveComponent/>} /> */}
   
            <Route path="rbgrid" element={<RBGrid/>} />
            <Route path="dropdown1" element={<Dropdown1/>} />
            {/* <Route path="rbbadges" element={<RBBadges/>} /> */}
            <Route path="useState-counter1" element={<Counter1 />} />
            <Route path="useReducer-counter2" element={<Counter2 />} />
            <Route path="todolist" element={<TodoList />} />
            <Route path="profile" element={<Profile1 />} />
            <Route path="todoapp" element={<TodoApp/>}/>
            <Route path="home" element={<Home/>}/>
            <Route path="rbbadges" element={<RBBadges/>}/>
            <Route path="rbprogressbar" element={<Progressbar/>}/>
            <Route path="reactbadg" element={<ReactBadg/>}/>
            <Route path="breadcrumb" element={<RBBreadcrumb/>}/>

            <Route path="bootstrap" element={<Bootstraps1/>}/>
            <Route path="rbbutton" element={<RBButton/>}/>
            <Route path="rblistgroup" element={<RBListGroup/>}/>
            <Route path="rbpagination" element={<RBPagination/>}/>
            <Route path="model" element={<Modal1/>}/>

            <Route path="formcontrol" element={<FormControl/>}/>
            <Route path="rbformcont" element={<RBFormContr/>}/>
            <Route path="formikform" element={<FormikForm/>}/>
            <Route path="rhbasicform" element={<RHBasicForm/>}/>
            <Route path="rhfyup" element={<RHFYup/>}/>
            <Route path="state" element={<StateManagement/>}/>
            <Route path="product" element={<Product/>}/>
            <Route path="wishlist" element={<WishList/>}/>
            <Route path="cartlist" element={<CartList/>}/>
            <Route path="blogs" element={<Blogs/>}/>
            <Route path="blogsd/:slug" element={<BlogDetails/>}/>
            <Route path="navigatehook" element={<NavigateHook/>}/>
            <Route path="navigatepage" element={<NavigatePage/>}/>
            <Route path="login" element={<LoginDetail/>}/>
            <Route path="use-effect-hook" element={<UseEffectHook/>}/>
            <Route path="use-ref-hook" element={<UseRefHook/>}/>
            <Route path="use-memo-hook" element={<UseMemoHook/>}/>

            {/* <Route path="rb-accordion" element={<RBAccordion/>}/> */}
            {/* <Route path="rbprogressbar" element={<Progressbar/>}/> */}

            {/* <Route path="reactbadg" element={<ReactBadg/>}/> */}
            {/* <Route path="badges" element={<RBBadges/>}/> */}

          </Route>
          
    </Routes>
    <Routes>
      <Route index element={<Home/>}/>ProtectedRoute
                 <Route element={<RootLayout />}>
                 <Route element={<ProtectedRoute />}>
      <Route path="/login" element={<LoginDetail />} />
      <Route path="/" element={<Home />} />
            <Route path="formcontrol" element={<FormControl/>}/>
            <Route path="rbformcont" element={<RBFormContr/>}/>
            <Route path="formikform" element={<FormikForm/>}/>
            <Route path="rhbasicform" element={<RHBasicForm/>}/>
            <Route path="rhfyup" element={<RHFYup/>}/>
    </Route>

            </Route>
    </Routes>
   
    </div>
    </div>
    </>
  )
}

export default DeclarativeMode