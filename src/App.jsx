import './App.css'
import { Route, Routes } from "react-router-dom"
import HomePage from "./common/pages/HomePage"
import Contact from "./common/pages/Contact"
import HomeGallery from "./common/pages/HomeGallery"
import PageNotFnd from "./common/pages/PageNotFnd"
import Offers from './common/pages/Offers'
import Blog from './common/pages/Blog'
import WhatWeDo from './common/pages/WhatWeDo'
import Auth from './common/pages/Auth'
import Kitchen from './common/pages/products/Kitchen'
import Bedroom from './common/pages/products/Bedroom'
import DiningRoom from './common/pages/products/DiningRoom'
import LivingRoom from './common/pages/products/LivingRoom'
import AdminDashboard from './admin/pages/AdminDasboard'
import Packages from './admin/pages/Packages'
import { useEffect, useState } from 'react'
import Preloader from './common/pages/Preloader'
import Users from './admin/pages/Users'
import Designers from './admin/pages/Designers'
import Bookings from './admin/pages/Bookings'
import Profile from './admin/pages/Profile'
import Feedback from './admin/pages/Feedback'
import Payments from './admin/pages/Payments'
import AdminDesignerProfile from './admin/pages/AdminDesignerProfile'
import DesignerDashboard from './designers/pages/DesignerDashboard'
import DesignerBookings from './designers/pages/DesignerBookings'
import DesignerUpdates from './designers/pages/DesignerUpdates'
import DesignerFeedback from './designers/pages/DesignerFeedback'
import DesignerProfile from './designers/pages/DesignerProfile'
import UserDashboard from './user/pages/UserDashboard'
import UserBookings from './user/pages/UserBookings'
import UserProfile from './user/pages/UserProfile'


function App() {
  const [loader, setLoader] = useState(true)

  useEffect(() => {
    setTimeout(() => {
      setLoader(false)
    }, 2000)
  }, [])

  return (
    <>
      <Routes>
        {/* common */}
        <Route path="/" element={loader ? <Preloader /> : <HomePage />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/gallery" element={<HomeGallery />} />
        <Route path="/offers" element={<Offers />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/whatWeDo" element={<WhatWeDo />} />
        <Route path="*" element={<PageNotFnd />} />

        {/* products */}
        <Route path="/products/kitchen" element={<Kitchen />} />
        <Route path="/products/bedroom" element={<Bedroom />} />
        <Route path="/products/dining-room" element={<DiningRoom />} />
        <Route path="/products/living-room" element={<LivingRoom />} />

        {/* admin dashboard */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/users" element={<Users />} />
        <Route path="/admin/packages" element={<Packages />} />
        <Route path="/admin/designers" element={<Designers />} />
        <Route path="/admin/bookings" element={<Bookings />} />
        <Route path="/admin/profile" element={<Profile />} />
        <Route path="/admin/feedback" element={<Feedback />} />
        <Route path="/admin/payments" element={<Payments />} />
        <Route path="/admin/designers/:id" element={<AdminDesignerProfile />} />

        {/* designer dashboard */}
        <Route path="/designer" element={<DesignerDashboard />} />
        <Route path="/designer/profile" element={<DesignerProfile />} />
        <Route path="/designer/bookings" element={<DesignerBookings />} />
        <Route path="/designer/updates" element={<DesignerUpdates />} />
        <Route path="/designer/feedback" element={<DesignerFeedback />} />

        {/* user dasboard */}
        <Route path="/user" element={<UserDashboard />} />
        <Route path="/user/profile" element={<UserProfile />} />
        <Route path="/user/packages" element={<DesignerBookings />} />
        <Route path="/user/bookings" element={<UserBookings />} />
        <Route path="/user/payments" element={<DesignerFeedback />} />
        <Route path="/user/feedback" element={<DesignerFeedback />} />

      </Routes>
    </>
  )
}

export default App
