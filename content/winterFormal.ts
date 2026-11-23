// The Winter Formal page (/events/winter-formal).
// Text in [square brackets] shows on the site as a placeholder tag.

export const winterFormal = {
  year: 2026,
  // Show the Winter Formal banner at the top of the Upcoming Events page. Set to false once it's over.
  showOnEventsPage: true,

  // TODO: fill in the details.
  date: "[Date]",
  time: "[Time]",
  venue: "[Venue]",
  price: "[Price]",

  // The line in the glowing badge at the top of the page.
  ticketStatus: "General tickets out now",
  // The ticket page. Leave empty ("") to send people to the WhatsApp group instead,
  // where the code and link are shared.
  ticketUrl: "",

  // What's included, shown as a menu.
  evening: [
    { title: "A Two-Course Dinner", text: "A delectable two-course meal." },
    { title: "All You Can Drink", text: "All-you-can-drink alcohol, included in your ticket." },
    { title: "For the Club", text: "All the profits go back into the society." },
  ],

  // How tickets are released.
  steps: [
    { title: "Join the group chats", text: "Tickets are released in our WhatsApp group chats." },
    {
      title: "Watch for the drop",
      text: "A code and link unlock the ticket page. The social chat got first access at 6pm, then the general chat at 10pm.",
    },
    { title: "Be quick", text: "Tickets go fast. General tickets are out now, so grab yours while they last." },
  ],
};
