import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { Provider } from 'react-redux'
import store from './store/store.js'
import { RouterProvider,createBrowserRouter } from 'react-router-dom'
import Home from './Pages/Home.jsx'
import {AuthLayout,Login} from './components/index.js'
import AddPost from './Pages/AddPost.jsx'
import SignupPage from './Pages/SignupPage.jsx'
import EditPost from './Pages/EditPosts.jsx'
import Post from './Pages/Post.jsx' 
import AllPosts from './Pages/AllPost.jsx'
import AccountPage from './Pages/AccountPage.jsx'
import AllPostContainer from './Pages/AllPostContainer.jsx'
const router=createBrowserRouter([{
  path:"/",
  element:<App/>,
  children:[
    {
      path:"/",
      element:<Home/>
    },
    {
      path:"/login",
      element:(
        <AuthLayout authentication={false}>
          <Login/>
        </AuthLayout>
      )
    },
    {
      path:"/signup",
      element:(
        <AuthLayout authentication={false}>
          <SignupPage/>
        </AuthLayout>
      )
    },
    {
      path:"/all-posts-container",
      element:(
        <AuthLayout authentication> <AllPostContainer/></AuthLayout>
      )
    },
    {
      path:"/add-post",
      element:(
        <AuthLayout authentication> 
          <AddPost/>
        </AuthLayout>
      )
    },
    {
      path:"/edit-post/:slug",
      element:(<AuthLayout authentication> 
      <EditPost/>
      </AuthLayout>)
    },   {
      path:"/post/:slug",
      element:<Post/>
    },
    {
      path:"/account",
      element:(<AuthLayout authentication> 
      <AccountPage/>
      </AuthLayout>)
    } ,
    {
      path:"/all-posts",
      element:(
      <AllPosts/>
        )
    }
  ]
}])
ReactDOM.createRoot(document.getElementById('root')).render(
  <Provider store={store}>
 <RouterProvider router={router}/>
  </Provider>,
)
