/**
 * Lobola Day Celebration — Site Configuration
 * -------------------------------------------------------------------------
 * Update the values below whenever you are ready. All links, the embedded
 * Google Form, and the RSVP deadline on the website update automatically.
 */
window.EVENT_CONFIG = {
  // Paste your Google Form link here (e.g. "https://docs.google.com/forms/d/e/1FAIpQLSc.../viewform")
  // Both standard "/viewform" links and "?embedded=true" links are supported automatically.
  googleFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLSeUATyajOFg0qtVcBQzoKw4yAMPMxp7a-pgIKY7VGeypQ-9Mg/viewform",

  // Set your RSVP deadline once confirmed (e.g. "Friday, 15 January 2027").
  // Leave blank ("") to show "Kindly confirm at your earliest convenience".
  rsvpDeadline: "",

  // Event date & start time in ISO format (South Africa Standard Time, UTC+2) for the countdown & calendar file
  eventDateISO: "2027-02-13T12:00:00+02:00",

  // Calendar event details (.ics download)
  calendarEvent: {
    title: "Raphael & Jemimah — Lobola Day Celebration",
    description:
      "Celebrating the love story of Raphael Chitambira & Jemimah Kandemiiri. Starts at 12:00 PM. Venue: 77 Rennie Road, Benoni North AH. Dress code: Smart casual or traditional, in line with the Chocolate, Mocha, Cocoa, or Camel colour theme.",
    location: "77 Rennie Road, Benoni North AH",
    // UTC timestamps for 12:00 PM – 7:00 PM SAST (UTC+2) on 13 February 2027
    startDateTimeUTC: "20270213T100000Z",
    endDateTimeUTC: "20270213T170000Z",
  },
};
