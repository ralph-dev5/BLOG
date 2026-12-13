// ============================================================
//  EDIT THIS FILE to update your blog. No coding knowledge needed:
//  just change the text between the quotes and the numbers.
//
//  PHOTOS: every photo on the site is listed in this file, so you can
//  change any of them by hand:
//    - Top photo of the page:  "heroPhoto" below.
//    - Photos of a week:       the "photos" list inside that week.
//  Photo files live in "public/images". Write their path WITHOUT "public/",
//  e.g. the file public/images/week-10/01.jpg is written "images/week-10/01.jpg".
//
//  To change a photo, do ONE of these:
//    a) Replace the file: delete public/images/week-01/03.jpg and put your
//       new picture there with the same name. Nothing else to edit.
//    b) Point to a different file: change the path in the list below.
//       Any file name and type works (.jpg, .jpeg, .png, .webp), e.g.
//       "images/week-01/team-photo.png". File names are case-sensitive.
//  To remove a photo, delete its "..." from the list (and the comma after it).
//  To reorder photos, move the "..." entries around in the list.
//
//  The journal previews the first 4 photos of a week; a button shows the rest.
//  If a photo is missing, a placeholder box shows the path it expected.
// ============================================================

export const BLOG = {
  name: "Ralph Adrian B. Marabillo",
  course: "BS Information Technology",
  school: "The Lewis College",
  company: "SAFADECO",
  department: "IT Department",
  supervisor: "Sonny Ermino",
  startDate: "2026-08-24",
  requiredHours: 488,

  heroPhoto: "images/week-07/08.jpg",

  intro:
    "Welcome to my OJT journal! This blog documents my 488-hour On-the-Job Training: " +
    "the tasks I worked on, the people I met, and the lessons I learned along the way.",

  // One entry per week. Add, remove, or edit as needed.
  // "hours" is how many hours you rendered that week; the progress bar adds them up.
  // The paragraphs below were drafted from your photos. Rewrite them in your own words!
  entries: [
    {
      week: 1,
      date: "August 24 – August 28, 2026",
      hours: 40,
      title: "First Week: Meeting the Team & Event Setup",
      // Each "..." inside the [ ] is one paragraph. Add as many as you like.
      text: [
        "My first week of OJT started with helping the team prepare for an event. We blew up " +
          "pink and black balloons, arranged the tables, and decorated the hall before the guests arrived.",
        "I also got to know my co-trainees and the staff, and helped tidy and organize the office " +
          "storage room. It was a fun way to start and it made me feel welcome right away.",
      ],
      learned: "Every task matters, even the small ones. Helping out is the fastest way to become part of the team.",
      photos: [
        "images/week-01/01.jpg", "images/week-01/02.jpg", "images/week-01/03.jpg", "images/week-01/04.jpg",
        "images/week-01/05.jpg", "images/week-01/06.jpg", "images/week-01/07.jpg", "images/week-01/08.jpg",
      ],
    },
    {
      week: 2,
      date: "August 31 – September 4, 2026",
      hours: 40,
      title: "Setting Up Computers",
      text: [
        "This week I was assigned to set up desktop computers. I connected the monitors, keyboards, " +
          "and system units, then turned each one on to make sure it was working properly.",
        "I also used a laptop to work on documents for the office, which helped me get familiar " +
          "with the files and systems they use every day.",
      ],
      learned: "Always test a computer after setting it up. A loose cable can cause a lot of problems later.",
      photos: ["images/week-02/01.jpg", "images/week-02/02.jpg", "images/week-02/03.jpg", "images/week-02/04.jpg"],
    },
    {
      week: 3,
      date: "September 7 – September 11, 2026",
      hours: 40,
      title: "Paperwork & Documents",
      text: [
        "This week was focused on paperwork. I reviewed printed documents, checked the details, " +
          "and encoded the information on the laptop.",
        "It taught me that IT work is not only about hardware. Accurate records and organized " +
          "files are just as important.",
      ],
      learned: "Attention to detail is important. One wrong entry can affect the whole record.",
      photos: ["images/week-03/01.jpg", "images/week-03/02.jpg", "images/week-03/03.jpg"],
    },
    {
      week: 4,
      date: "September 14 – September 18, 2026",
      hours: 40,
      title: "Hardware Hauling, Testing & Inventory",
      text: [
        "We moved monitors, system units, and other equipment, then checked which units were still " +
          "working. I tested power supplies and wiring, and connected desktop units in the office.",
        "I also encoded the equipment list in a spreadsheet for inventory, and helped fix a printer. " +
          "It was a busy week with a lot of hands-on work.",
      ],
      learned: "Keeping an inventory makes it easy to know what equipment is available and what needs repair.",
      photos: [
        "images/week-04/01.jpg", "images/week-04/02.jpg", "images/week-04/03.jpg", "images/week-04/04.jpg",
        "images/week-04/05.jpg", "images/week-04/06.jpg", "images/week-04/07.jpg", "images/week-04/08.jpg",
        "images/week-04/09.jpg", "images/week-04/10.jpg", "images/week-04/11.jpg", "images/week-04/12.jpg",
      ],
    },
    {
      week: 5,
      date: "September 21 – September 26, 2026",
      hours: 40,
      title: "Repairs, LAN Cables & PC Maintenance",
      text: [
        "This was one of my favorite weeks. I opened up a laptop to check its parts, crimped LAN " +
          "cables, and cleaned and checked the inside of desktop computers.",
        "We also sorted through old units, printers, and monitors, and I helped with encoding at the office desk.",
      ],
      learned: "Be patient and careful when opening a device. Keep the screws organized so it goes back together correctly.",
      photos: [
        "images/week-05/01.jpg", "images/week-05/02.jpg", "images/week-05/03.jpg", "images/week-05/04.jpg",
        "images/week-05/05.jpg", "images/week-05/06.jpg", "images/week-05/07.jpg", "images/week-05/08.jpg",
        "images/week-05/09.jpg", "images/week-05/10.jpg", "images/week-05/11.jpg", "images/week-05/12.jpg",
        "images/week-05/13.jpg",
      ],
    },
    {
      week: 6,
      date: "September 28 – October 2, 2026",
      hours: 40,
      title: "Sorting Records",
      text: [
        "This week I helped sort and organize a large pile of printed records and reports, " +
          "making sure every document was in the right group.",
      ],
      learned: "Organization saves time. A well-sorted file is easy to find when someone needs it.",
      photos: ["images/week-06/01.jpg"],
    },
    {
      week: 7,
      date: "October 5 – October 9, 2026",
      hours: 40,
      title: "Cleaning CPUs & Setting Up Workstations",
      text: [
        "We unpacked new LAN cables and cleaned the dust out of system units using an air blower. " +
          "Then I set up new workstations, connected the monitors, and routed the cables neatly.",
        "To end the week, I attended the Lewisian Gala 2026.",
      ],
      learned: "Regular cleaning keeps computers running cooler and lasting longer.",
      photos: [
        "images/week-07/01.jpg", "images/week-07/02.jpg", "images/week-07/03.jpg", "images/week-07/04.jpg",
        "images/week-07/05.jpg", "images/week-07/06.jpg", "images/week-07/07.jpg", "images/week-07/08.jpg",
      ],
    },
    {
      week: 8,
      date: "October 12 – October 16, 2026",
      hours: 40,
      title: "Laptop Check-up & Ceiling Installation",
      text: [
        "I opened and checked a laptop, then helped the team with an installation in the ceiling. " +
          "I held the ladder steady while my co-worker worked overhead.",
      ],
      learned: "Safety first. Someone should always hold the ladder when working up high.",
      photos: ["images/week-08/01.jpg", "images/week-08/02.jpg", "images/week-08/03.jpg"],
    },
    {
      week: 9,
      date: "October 19 – October 23, 2026",
      hours: 40,
      title: "Office Workstation Maintenance",
      text: [
        "This week I worked on the office workstations: checking the computers at the desks, " +
          "cleaning the dust out of the equipment with an air blower, and fixing the connections under the desk.",
      ],
      learned: "Preventive maintenance stops small problems before they become big ones.",
      photos: ["images/week-09/01.jpg", "images/week-09/02.jpg", "images/week-09/03.jpg", "images/week-09/04.jpg"],
    },
    {
      week: 10,
      date: "October 26 – October 30, 2026",
      hours: 40,
      title: "PC Repair & On-site Support",
      text: [
        "This week I opened up desktop computers to check the parts inside, and worked on a " +
          "computer using the command line.",
        "I also helped with a monitor at the store counter together with a co-trainee, " +
          "and worked on a computer in one of the offices.",
      ],
      learned: "IT support means going to where the problem is and working with the people who use the equipment.",
      photos: [
        "images/week-10/01.jpg", "images/week-10/02.jpg", "images/week-10/03.jpg", "images/week-10/04.jpg",
        "images/week-10/05.jpg",
      ],
    },
    {
      week: 11,
      date: "November 2 – November 6, 2026",
      hours: 40,
      title: "CCTV Wiring & Cable Crimping",
      text: [
        "This week was about cameras and cables. I worked on the wiring of a ceiling CCTV camera, " +
          "connected wires in a power supply box, and used a crimping tool on cables.",
        "I also connected the cables of system units in the office.",
      ],
      learned: "Check every wire and connector carefully. One bad connection can stop the whole device from working.",
      photos: ["images/week-11/01.jpg", "images/week-11/02.jpg", "images/week-11/03.jpg", "images/week-11/04.jpg"],
    },
    {
      week: 12,
      date: "November 9 – November 13, 2026",
      hours: 48,
      title: "Last Week: Final Tasks & Certificate of Completion",
      text: [
        "For my last week, I worked on a system unit and connected a monitor.",
        "I also received my Certificate of Completion from SAFADECO together with my co-trainees. " +
          "With this week, I completed all 488 hours of my OJT. Thank you to everyone who guided me!",
      ],
      learned: "Every week taught me something new. Patience, teamwork, and a willingness to learn helped me finish.",
      photos: [
        "images/week-12/01.jpg", "images/week-12/02.jpg", "images/week-12/03.jpg", "images/week-12/04.jpg",
        "images/week-12/05.jpg",
      ],
    },
  ],
};
