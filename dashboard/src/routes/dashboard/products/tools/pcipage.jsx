import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSupabaseClient } from '@supabase/auth-helpers-react';
import DatePicker from 'react-datepicker';

import 'react-datepicker/dist/react-datepicker.css';
import './tools.css'; // your custom styles

const PCIPage = () => {
  const supabase = useSupabaseClient();
  const navigate = useNavigate();

  const [newEvent, setNewEvent] = useState({
    title: 'PCI Compliance Review',
    start: new Date(),
    end: new Date()
  });

  const [isCreating, setIsCreating] = useState(false);

  const handleAddEvent = async () => {
    setIsCreating(true);
    try {
      const { data: { session }, error } = await supabase.auth.getSession();
      if (error || !session?.provider_token) throw new Error('Session or provider token not available.');

      const event = {
        summary: newEvent.title,
        start: { dateTime: newEvent.start.toISOString() },
        end: { dateTime: newEvent.end.toISOString() }
      };

      const response = await fetch('https://www.googleapis.com/calendar/v3/calendars/primary/events', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${session.provider_token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(event)
      });

      if (!response.ok) throw new Error('Failed to create event');

      navigate('/calendar'); // navigate after success
    } catch (error) {
      alert(`Error: ${error.message}`);
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <div className="event-form-container">
        <h2 className="form-title">Add PCI Event</h2>
        <div className='input-row'> 
      <input
        type="text"
        placeholder="Event Title"
        className="event-title-input"
        value={newEvent.title}
        onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
      />

      <DatePicker
        selected={newEvent.start}
        onChange={(start) => setNewEvent({ ...newEvent, start })}
        showTimeSelect
        dateFormat="Pp"
        className="date-picker"
        placeholderText="Start Date"
      />

      <DatePicker
        selected={newEvent.end}
        onChange={(end) => setNewEvent({ ...newEvent, end })}
        showTimeSelect
        dateFormat="Pp"
        className="date-picker"
        placeholderText="End Date"
      />

      <button className="add-event-button" onClick={handleAddEvent} disabled={isCreating}>
        {isCreating ? 'Creating...' : 'Add Event'}
      </button>
      </div>
    </div>
  );
};

export default PCIPage;
