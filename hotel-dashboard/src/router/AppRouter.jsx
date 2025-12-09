// src/router/AppRouter.jsx
import React from "react";
import { Routes, Route } from "react-router-dom";

import LayoutWrapper from "../components/layout/LayoutWrapper";

// Pages
import Dashboard from "../pages/Dashboard/Dashboard";

// Rooms
import RoomsList from "../pages/Rooms/RoomsList";
import CreateRoom from "../pages/Rooms/CreateRoom";

// Staff
import StaffList from "../pages/Staff/StaffList";
import AddStaff from "../pages/Staff/AddStaff";

// Bookings
import BookingsList from "../pages/Bookings/BookingsList";

import CreateGuest from "../pages/Guests/CreateGuest";
import GuestsList from "../pages/Guests/GuestsList";
import Settings from "../pages/Settings/Settings";
import Reports from "../pages/Reports/Reports";
import CreateBooking from "../pages/Bookings/CreateBooking";
import Login from "../pages/settings/Login";
import Logout from "../pages/Settings/Logout";
import Profile from "../pages/Settings/Profile";
import EditRoom from "../pages/Rooms/EditRoom";
import EditStaff from "../pages/Staff/EditStaff";


export default function AppRouter() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <LayoutWrapper>
            <Dashboard />
          </LayoutWrapper>
        }
      />

      {/* Rooms */}
      <Route
        path="/rooms"
        element={
          <LayoutWrapper>
            <RoomsList />
          </LayoutWrapper>
        }
      />

      <Route
        path="/rooms/create"
        element={
          <LayoutWrapper>
            <CreateRoom />
          </LayoutWrapper>
        }
      />

      <Route path="/rooms/edit/:id"
       element={ <LayoutWrapper>
            <EditRoom />
          </LayoutWrapper>} />


      {/* Bookings */}
      <Route
        path="/bookings"
        element={
          <LayoutWrapper>
            <BookingsList />
          </LayoutWrapper>
        }
      />
       <Route
        path="/bookings/create"
        element={
          <LayoutWrapper>
            <CreateBooking />
          </LayoutWrapper>
        }
      />

      {/* Staff */}
      <Route
        path="/staff"
        element={
          <LayoutWrapper>
            <StaffList />
          </LayoutWrapper>
        }
      />

      <Route
        path="/staff/edit"
        element={
          <LayoutWrapper>
            <EditStaff />
          </LayoutWrapper>
        }
      />
       <Route
        path="/staff/create"
        element={
          <LayoutWrapper>
            <AddStaff />
          </LayoutWrapper>
        }
      />
<Route
  path="/guests"
  element={
    <LayoutWrapper>
      <GuestsList />
    </LayoutWrapper>
  }
/>

<Route
  path="/guests/create"
  element={
    <LayoutWrapper>
      <CreateGuest />
    </LayoutWrapper>
  }
/>

<Route
  path="/reports"
  element={
    <LayoutWrapper>
      <Reports />
    </LayoutWrapper>
  }
/>
<Route
  path="/settings"
  element={
    <LayoutWrapper>
      <Settings />
    </LayoutWrapper>
  }
/>
<Route
  path="/settings/login"
  element={
    <LayoutWrapper>
      <Login />
    </LayoutWrapper>
  }
/>
<Route
  path="/settings/logout"
  element={
    <LayoutWrapper>
      <Logout />
    </LayoutWrapper>
  }
/>
<Route
  path="/settings/profile"
  element={
    <LayoutWrapper>
      <Profile />
    </LayoutWrapper>
  }
/>
    </Routes>
    
  );
}
