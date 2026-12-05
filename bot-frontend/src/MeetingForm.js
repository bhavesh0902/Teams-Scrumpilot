import React, { useState } from 'react';
import axios from 'axios';
import './MeetingForm.css'; // Import the custom CSS file

const MeetingForm = () => {
  // Other existing state variables
  const [meetingUrl, setMeetingUrl] = useState('');
  const [personName, setPersonName] = useState('');
  const [status, setStatus] = useState('');
  const [blocker, setBlocker] = useState('');
  const [responseMessage, setResponseMessage] = useState('');
  
  // Add isSubmitting state
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Set the button to the submitting state
    setIsSubmitting(true);

    const payload = {
      joinURL: meetingUrl,
      PersonName: personName,
      Status: status,
      Blocker: blocker
    };

    try {
        const response = await axios.post('https://intense-brook-73754-1290fec9e1c7.herokuapp.com/https://bs.teamsmeetingbot.com/calls', payload, {
        headers: {
          'Content-Type': 'application/json'
        }
      });

      setResponseMessage('Request sent successfully!');
      console.log(response.data);
    } catch (error) {
      setResponseMessage('Error sending request');
      console.error('There was an error!', error);
    } finally {
      // Reset the submitting state after request completes
      setIsSubmitting(false);
    }
  };

  return (
    <div className="form-container">
      <h1 className="form-title">Teams Meeting Bot</h1>
      <form onSubmit={handleSubmit} className="form">
        <div className="form-group">
          <label htmlFor="meetingUrl" className="form-label">Teams Meeting URL</label>
          <input
            type="url"
            id="meetingUrl"
            value={meetingUrl}
            onChange={(e) => setMeetingUrl(e.target.value)}
            className="form-input"
            placeholder="Enter Teams Meeting URL"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="personName" className="form-label">Person Name</label>
          <input
            type="text"
            id="personName"
            value={personName}
            onChange={(e) => setPersonName(e.target.value)}
            className="form-input"
            placeholder="Enter Person Name"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="status" className="form-label">Status</label>
          <textarea
            id="status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="form-input"
            placeholder="Enter Status"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="blocker" className="form-label">Blocker</label>
          <textarea
            id="blocker"
            value={blocker}
            onChange={(e) => setBlocker(e.target.value)}
            className="form-input"
            placeholder="Enter Blocker"
            required
          />
        </div>

        {/* Disable the button if the form is being submitted */}
        <button type="submit" className="form-button" disabled={isSubmitting}>
          {/* Show different text based on submitting state */}
          {isSubmitting ? 'Sending...' : 'Send Request'}
        </button>
      </form>
      {responseMessage && <p className="response-message">{responseMessage}</p>}
    </div>
  );
};

export default MeetingForm;
