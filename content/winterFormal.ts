// The Winter Formal page (/events/winter-formal).
// Text in [square brackets] shows on the site as a placeholder tag.

export const winterFormal = {
  year: 2026,
  // Show the Winter Formal banner at the top of the Upcoming Events page. Set to false once it's over.
  showOnEventsPage: true,

  date: "Friday 4 December",
  time: "7–10pm",
  venue: "Crypt on the Green, Clerkenwell",
  // The full address, used for the map link.
  address: "Crypt on the Green, St James Church Clerkenwell, Clerkenwell Close, London EC1R 0EA",
  price: "£75",
  dressCode: "Strictly black tie",
  plusOnes: "Plus ones are welcome",
  accessibility: "Please note: the venue is not wheelchair accessible.",

  // The line in the glowing badge at the top of the page.
  ticketStatus: "General tickets out now",
  // The ticket page. Leave empty ("") to send people to the WhatsApp group instead,
  // where the code and link are shared.
  ticketUrl: "https://studentsunionucl.org/whats-on/events-activities/ucl-volleyball-winter-formal",

  // What's included, shown as a menu.
  evening: [
    { title: "A Two-Course Dinner", text: "A delectable two-course meal." },
    {
      title: "All You Can Drink",
      text: "Unlimited prosecco, wine, beer and soft drinks, while stocks last.",
    },
    { title: "For the Club", text: "All the profits go back into the society." },
  ],

  // How tickets are released.
  steps: [
    { title: "Join the group chats", text: "Tickets are released in our WhatsApp group chats." },
    {
      title: "Watch for the drop",
      text: "A code and link unlock the ticket page. The social chat got first access at 6pm, then the general chat at 10pm.",
    },
    {
      title: "Buy on the SU website",
      text: "Tickets are £75 on the UCL SU website (log in with your UCL account). Numbers are very limited, so grab yours while they last. Plus ones are welcome.",
    },
  ],
};
