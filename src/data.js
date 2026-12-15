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
      title: "Balloons Before Cables",
      // Each block that ends with a comma is one paragraph. The "+" joins its lines together;
      // keep the space before each closing quote.
      text: [
        "I thought my OJT would begin in front of a computer. Instead, it began with balloons. The " +
          "office was getting ready for an event, so my co-trainees and I blew up pink and black " +
          "balloons, arranged the tables, sorted documents, and tidied the storage room. By the time " +
          "the hall was ready, we were no longer strangers to each other.",
        "The technical work came soon after. We looked at printers that were giving the office " +
          "trouble, then moved on to the CCTV system, where we connected the camera wires to the DVR " +
          "and waited for the picture to show on the monitor. Seeing a live view appear from cables " +
          "we had connected ourselves was the moment the training started to feel real.",
        "I ended the week with a simple lesson: no task is too small. The balloons helped me know " +
          "the team, and knowing the team made the harder work easier.",
      ],
      photos: [
        "images/week-01/01.jpg", "images/week-01/02.jpg", "images/week-01/04.jpg", "images/week-01/05.jpg",
        "images/week-01/06.jpg", "images/week-01/07.jpg",
      ],
    },
    {
      week: 2,
      date: "August 31 – September 4, 2026",
      hours: 40,
      title: "Computers With a New Home",
      text: [
        "In my second week, the computers finally arrived on my table. Some were meant for schools " +
          "as a donation, so each one had to be checked first. I connected the monitors, keyboards, " +
          "and system units, turned them on, and looked for the cause whenever something did not " +
          "work. Knowing that students would use these computers made me want to check every cable " +
          "twice.",
        "After testing, we cleaned the units and wrapped them in plastic so they would arrive in " +
          "good condition. We also helped with the Arangkada launching, from the preparations to " +
          "cleaning up when it was over, and we prepared brochures for the people attending.",
        "What stayed with me was how much work happens before anyone sees the result. People at a " +
          "launching see the finished setup. That week, I was part of the team behind it.",
      ],
      photos: ["images/week-02/01.jpg", "images/week-02/02.jpg", "images/week-02/03.jpg", "images/week-02/04.jpg"],
    },
    {
      week: 3,
      date: "September 7 – September 11, 2026",
      hours: 40,
      title: "The Quiet Week",
      text: [
        "After the noise of the launching, week three was quiet. The cables were replaced by paper, " +
          "and most of my day was spent reading, checking, and encoding documents on a laptop.",
        "One of our tasks was turning an ordinary PDF into a form that people can fill in on a " +
          "computer. It sounds easy, but every field has to be in the right place or the form becomes " +
          "confusing to use. We also listed old documents that were set for disposal, making sure " +
          "that each one was recorded before it left the shelf.",
        "I used to think of IT as mostly hardware. This week changed that. A wrong entry in a " +
          "record can cause as much trouble as a broken part, and it is much harder to notice.",
      ],
      photos: ["images/week-03/01.jpg", "images/week-03/03.jpg"],
    },
    {
      week: 4,
      date: "September 14 – September 18, 2026",
      hours: 40,
      title: "What Gets Thrown Away",
      text: [
        "The documents we listed in week three came back to us in week four, this time for the " +
          "shredder. We destroyed them properly because many papers contain personal information that " +
          "should never end up in an ordinary trash bin. I had not thought of shredding as a kind of " +
          "security until I was the one doing it.",
        "Next came the old equipment. We carried monitors, system units, and printers out of " +
          "storage and separated the ones that were damaged. I tested power supplies and wiring, " +
          "worked on a printer, and encoded the items in a spreadsheet so that everything for " +
          "disposal was accounted for.",
        "It was a tiring week, but it showed me the last part of a computer's life. Equipment does " +
          "not simply disappear when it breaks. Someone has to check it, list it, and dispose of it " +
          "the right way.",
      ],
      photos: [
        "images/week-04/01.jpg", "images/week-04/02.jpg", "images/week-04/03.jpg", "images/week-04/04.jpg",
        "images/week-04/07.jpg", "images/week-04/08.jpg", "images/week-04/10.jpg", "images/week-04/11.jpg",
      ],
    },
    {
      week: 5,
      date: "September 21 – September 26, 2026",
      hours: 40,
      title: "Moving Day in Casiguran",
      text: [
        "Week five took us out to the Casiguran branch. The first floor was being renovated, so the " +
          "IT equipment had to move upstairs. We took down the cameras, unplugged the computers and " +
          "printers, gathered the network devices and wiring, carried it all to the second floor, and " +
          "put everything back together so the branch could keep working.",
        "The CCTV was the part I remember most. In week one, I had only helped connect it. This " +
          "time, we also had to set up its network connection, using a monitor and the DVR to go " +
          "through the settings. I also practiced with LAN cables and opened up a laptop and several " +
          "desktop units to check and clean them.",
        "Taking a system apart taught me more than looking at a finished one. I learned to keep the " +
          "screws together, to remember where each cable came from, and to be patient when something " +
          "did not work the first time.",
      ],
      photos: [
        "images/week-05/01.jpg", "images/week-05/02.jpg", "images/week-05/03.jpg", "images/week-05/04.jpg",
        "images/week-05/05.jpg", "images/week-05/07.jpg", "images/week-05/08.jpg", "images/week-05/09.jpg",
        "images/week-05/10.jpg", "images/week-05/11.jpg", "images/week-05/12.jpg", "images/week-05/13.jpg",
      ],
    },
    {
      week: 6,
      date: "September 28 – October 2, 2026",
      hours: 40,
      title: "Counting Everything",
      text: [
        "This week, we went from one department to another with a list. We recorded every device we " +
          "found in the main departments and the Sorsogon branch, from desktops and laptops to " +
          "printers and money counters. I also helped sort a large pile of printed records and " +
          "reports into their proper groups.",
        "Going around the offices let me see how each department depends on its equipment. A money " +
          "counter matters to one office, while a printer matters more to another. Before this, I " +
          "only knew the computers that were brought to us. Now I knew where they came from and who " +
          "was using them.",
        "Counting is not exciting work, but I understood its purpose by the end of the week. You " +
          "cannot take care of equipment if you do not know that you have it.",
      ],
      photos: ["images/week-06/01.jpg"],
    },
    {
      week: 7,
      date: "October 5 – October 9, 2026",
      hours: 40,
      title: "The Road to Legazpi",
      text: [
        "In week seven, we traveled to the Legazpi branch for Preventive Maintenance Service, or " +
          "PMS. This was cleaning on a bigger scale. We brought the system units outside, opened " +
          "them, and used an air blower to push out the dust that had collected inside. We also " +
          "cleaned printers and cash counters.",
        "After the cleaning, each unit went back to its desk. I connected the monitors, passed the " +
          "cables through the tables, and arranged the wiring so that the workstations looked neat. " +
          "Good cable management is not only for appearance. When something stops working, it is much " +
          "easier to find the problem if the wires are not tangled.",
        "The week ended very differently from how it started. I changed out of my dusty work " +
          "clothes and attended the Lewisian Gala 2026.",
      ],
      photos: [
        "images/week-07/01.jpg", "images/week-07/02.jpg", "images/week-07/04.jpg", "images/week-07/05.jpg",
        "images/week-07/06.jpg", "images/week-07/07.jpg",
      ],
    },
    {
      week: 8,
      date: "October 12 – October 16, 2026",
      hours: 40,
      title: "When the System Went Down",
      text: [
        "Until this week, most of our work was about preventing problems. In week eight, there was " +
          "already one. The E-Coop system had failed because of a database issue, and employees " +
          "needed it for their daily work. Our supervisor gave us a temporary fix to apply while the " +
          "main problem was being solved.",
        "We went through the system units and laptops in the main office and the Sorsogon branch, " +
          "applied the configuration, and tested each one before moving to the next. The steps were " +
          "the same every time, but we could not be careless, because someone was waiting to use " +
          "every computer we touched. I also helped with work near the ceiling, holding the ladder " +
          "while my co-trainee worked overhead.",
        "When the pressure was lower, we turned old cardboard boxes into Christmas gift decorations " +
          "with shiny wrapping. It was a good way to end a serious week, and it reminded me of the " +
          "balloons from my first days.",
      ],
      photos: ["images/week-08/01.jpg", "images/week-08/03.jpg"],
    },
    {
      week: 9,
      date: "October 19 – October 23, 2026",
      hours: 40,
      title: "From the Store to the Farm",
      text: [
        "Week nine had us moving again. At Salvacion Mart, we went through the shelves and the " +
          "storage area, listing which items were still good and which were defective. While we were " +
          "there, the cashier's computer had no internet connection. The cause was the LAN cable, so " +
          "we crimped it again and the connection came back. We also checked a monitor at the " +
          "counter.",
        "From there, we went to the Castilla branch to check the system unit and the CCTV cameras " +
          "at the farm. I did not expect an IT job to bring me to a farm, but cameras need checking " +
          "wherever they are installed. Back at the office, I continued cleaning and checking " +
          "workstations, and we learned to install Windows on a unit that had just been put together.",
        "Crimping a cable at a table is practice. Crimping one while a cashier is waiting is " +
          "different. That small repair showed me how the things I practiced could solve a real " +
          "problem.",
      ],
      photos: [
        "images/week-09/07.jpg", "images/week-09/05.jpg", "images/week-09/08.jpg", "images/week-09/06.jpg",
        "images/week-09/01.jpg", "images/week-09/02.jpg", "images/week-09/03.jpg", "images/week-09/04.jpg",
      ],
    },
    {
      week: 10,
      date: "October 26 – October 30, 2026",
      hours: 40,
      title: "Building the Cabinet",
      text: [
        "This week, we built something from the beginning. A new data cabinet arrived in parts, and " +
          "we put it together by following the manual. We had to fit each piece in the right order, " +
          "because one mistake at the start would mean taking it apart again later.",
        "We also installed another CCTV camera in a corner of the IT department to cover an area " +
          "that needed monitoring. I drilled the hole for it near the ceiling, and we connected the " +
          "wires of the power supply box. Between these tasks, I opened desktop units to check their " +
          "parts and worked on a computer using the command line.",
        "In the first week, I followed every instruction because I did not know what came next. By " +
          "week ten, I could look at the parts on the floor and begin to understand how they would " +
          "fit together. I was still learning, but I was no longer guessing.",
      ],
      photos: [
        "images/week-10/03.jpg", "images/week-10/04.jpg", "images/week-10/06.jpg", "images/week-10/07.jpg",
        "images/week-10/05.jpg", "images/week-10/08.jpg", "images/week-10/01.jpg", "images/week-10/02.jpg",
      ],
    },
    {
      week: 11,
      date: "November 2 – November 6, 2026",
      hours: 40,
      title: "Back to Casiguran",
      text: [
        "We returned to the Casiguran branch, the same place where we had moved all the equipment " +
          "in week five. This time, we were there to improve the connections. I used a crimping tool " +
          "to make LAN cables, and we ran them to the data cabinet.",
        "We then arranged the network cables, cut plastic covers to the right length, and placed " +
          "them over the exposed wires along the wall and ceiling. We also added more CCTV cameras " +
          "around the branch. Almost everything we did used something from an earlier week: the " +
          "wiring from week one, the crimping from week five, and the cable management from Legazpi.",
        "Coming back to the same branch let me see my own progress. The place was familiar, and so " +
          "was the work. I also learned that a clean installation protects the cables and helps the " +
          "next person who has to repair them.",
      ],
      photos: [
        "images/week-11/05.jpg", "images/week-11/06.jpg", "images/week-11/07.jpg", "images/week-11/03.jpg",
        "images/week-11/01.jpg", "images/week-11/04.jpg",
      ],
    },
    {
      week: 12,
      date: "November 9 – November 13, 2026",
      hours: 48,
      title: "The Last Bag",
      text: [
        "My OJT started with preparing for an event, and it ended with preparing something for " +
          "other people too. We packed school supplies into bags, with a different color for each " +
          "grade from Grade 1 to Grade 6. Inside were paper, crayons, pens, erasers, and glue. We " +
          "also repacked rice into 2-kilogram bags for the members of the Gubat branch.",
        "There was still some technical work to finish, so I worked on a system unit and connected " +
          "a monitor. Then it was our turn to say thank you. My co-trainees and I bought pansit bilao " +
          "and drinks to share with the employees who had guided us for twelve weeks.",
        "On our last day, SAFADECO gave us our Certificates of Completion, and we took photos with " +
          "the IT Department. I came in expecting to learn about computers, and I did. But I also " +
          "learned to be patient, to work with a team, and to take small tasks seriously. After 488 " +
          "hours, I left SAFADECO with more confidence than I had when I was tying balloons in week " +
          "one. Thank you to everyone who was part of this story.",
      ],
      photos: [
        "images/week-12/01.jpg", "images/week-12/02.jpg", "images/week-12/03.jpg", "images/week-12/04.jpg",
        "images/week-12/05.jpg",
      ],
    },
  ],
};
