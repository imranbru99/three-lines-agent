export const BOUNDARY =
  "Three Lines keeps a day log of three short sentences. A day is complete only when line one, line two, and line three are all non-empty after trimming. THREE_COUNT files how many complete days fall in the current Monday-to-Sunday week. An incomplete day is not counted. This is a line log, not a mood treatment.";

export const SEED_DAYS = [
  {
    offset: 0,
    lines: [
      "I reset the cellar light after the bulb blew at breakfast.",
      "The parcel from the stationers arrived before the post van left.",
      "I copied the boiler service date onto the kitchen calendar.",
    ],
  },
  {
    offset: 1,
    lines: [
      "The side gate latch needed a new screw from the jar.",
      "I walked the water meter reading down to the council office.",
      "The spare house key is back on the hook by the coats.",
    ],
  },
  {
    offset: 2,
    lines: [
      "I filed the insurance letter in the blue drawer.",
      "The kitchen tap dripped until I tightened the packing nut.",
      "I left a note for the window cleaner about Thursday.",
    ],
  },
  {
    offset: 3,
    lines: [
      "The library returned my call about the overdue atlas.",
      "I moved the winter boots off the hall radiator.",
      "The milk bill is paid through the end of the month.",
    ],
  },
  {
    offset: 4,
    lines: [
      "The train from the junction ran eight minutes late.",
      "I bought a book of stamps and one brown envelope.",
      "",
    ],
  },
] as const;

export const FAQ = [
  {
    q: "When is a day complete?",
    a: "A day is complete only when line one, line two, and line three are all non-empty after trimming. Spaces alone do not count as a line. If any of the three is blank, the day stays in the log and is incomplete.",
  },
  {
    q: "What does THREE_COUNT file?",
    a: "THREE_COUNT files how many complete days that member has in the current Monday-to-Sunday week. The result is a whole number. An incomplete day is not counted. A day from last week stays in the log and is not added to this week.",
  },
  {
    q: "What is countEnabled?",
    a: "countEnabled is the flag that allows filing. When it is on, an admin or a staff member can run due jobs from the admin button, or someone with the install can run npm run jobs. When it is off, the job refuses to file a number and records the failure.",
  },
  {
    q: "Is this a mood diary or a treatment?",
    a: "No. Three Lines is a line log. It does not score a mood, it does not suggest a feeling, and it does not offer treatment. Each line is a short sentence you chose to keep.",
  },
  {
    q: "Can I save a day with only two lines?",
    a: "Yes. The sheet is stored. The week page marks it incomplete. THREE_COUNT skips it. Fill the blank line later and run the job again if you want that day in the filed number.",
  },
  {
    q: "Who can change roles or delete an account?",
    a: "Only an admin. Staff cannot edit roles or delete users. Those server actions refuse anyone who is not an admin, even if a form is posted by hand.",
  },
  {
    q: "How do I export the log?",
    a: "The desk CSV page downloads your days and your filed week counts. Admins and staff with export permission can download every row on the install.",
  },
  {
    q: "Does the desk send email or take payment?",
    a: "No. Notices stay inside the desk. There is no email delivery, no checkout, no file upload, and no live model.",
  },
  {
    q: "How does the dark and light toggle work?",
    a: "The toggle sits in the header and on the desk. It stores light or dark in this browser. The page stays cream in the light theme, with one gold rule above the three numbered lines. Dark keeps the same rule on a deep ink page.",
  },
  {
    q: "What does the house ledger start with?",
    a: "The seeded member has four complete days in the current week and one day with only two lines. After the seed job runs, the filed count is 4.",
  },
] as const;
