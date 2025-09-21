// src/pages/Booking.tsx

import React,
{
  useState
}
from 'react';
import DateTimePicker from 'react-datetime-picker';
import 'react-datetime-picker/dist/DateTimePicker.css';
import 'react-calendar/dist/Calendar.css';
import 'react-clock/dist/Clock.css';
import {
  Link
}
from 'react-router-dom';

// Define a type for the date value
type ValuePiece = Date | null;
type Value = ValuePiece | [ValuePiece, ValuePiece];

export default function BookingPage() {
  const [value,
    onChange] = useState < Value > (new Date());
  const [notes,
    setNotes] = useState('');

  // This function now only shows a popup
  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!value) {
      alert("Please select a date and time.");
      return;
    }

    // This is the confirmation popup
    alert(`Meeting Scheduled! Your session is booked for: ${value.toLocaleString()}`);
  };

  return ( <
    div style = {
      {
        fontFamily: 'sans-serif',
        maxWidth: '600px',
        margin: '40px auto',
        padding: '20px'
      }
    } >
    <
    header style = {
      {
        textAlign: 'center',
        marginBottom: '40px'
      }
    } >
    <
    h1 style = {
      {
        color: '#004d40'
      }
    } > Book a Session < /h1> <
    p style = {
      {
        color: '#555'
      }
    } > Select a date,
    day,
    and time that works for you. < /p> <
    /header> <
    form onSubmit = {
      handleBooking
    } >
    <
    div style = {
      {
        marginBottom: '20px'
      }
    } >
    <
    h2 style = {
      {
        color: '#00796b',
        fontSize: '1.2rem'
      }
    } > Select Date & Time < /h2> <
    DateTimePicker onChange = {
      onChange
    }
    value = {
      value
    }
    minDate = {
      new Date()
    } // Users can't book in the past
    className = "custom-datetime-picker" / >
      <
      /div> <
      div style = {
        {
          marginBottom: '20px'
        }
      } >
      <
      h2 style = {
        {
          color: '#00796b',
          fontSize: '1.2rem'
        }
      } > Notes
    for Counselor(Optional) < /h2> <
    textarea value = {
      notes
    }
    onChange = {
      (e) => setNotes(e.target.value)
    }
    placeholder = "Add any notes..."
    style = {
      {
        width: '100%',
        minHeight: '100px',
        padding: '10px',
        borderRadius: '5px',
        border: '1px solid #ddd',
        boxSizing: 'border-box'
      }
    }
    /> <
    /div> <
    button type = "submit"
    className = "interactive-button"
    style = {
      {
        width: '100%',
        padding: '15px',
        fontSize: '1.2rem',
        marginTop: '20px'
      }
    } >
    Confirm Booking <
    /button> <
    /form> <
    div style = {
      {
        textAlign: 'center',
        marginTop: '20px'
      }
    } >
    <
    Link to = "/"
    className = "interactive-button-secondary" > Back to Home < /Link> <
    /div> <
    /div>
  );
}