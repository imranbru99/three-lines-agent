export const JOURNAL = [
  {
    slug: "a-finished-day-is-three-trimmed-lines",
    title: "A finished day is three trimmed lines",
    excerpt: "The desk does not grade the sentences. It only asks whether each of the three lines still has text after the spaces are removed.",
    authorName: "Maren Holt",
    content: `A line sheet has three numbered places and nothing else to score. Line one, line two, and line three. When you save, the desk trims each line. If a place holds only spaces, it is stored as empty.

A day is complete only when all three places are non-empty after that trim. Two careful sentences and a blank third line are a real sheet. They are not a complete day. The sheet stays in the log so you can see what you wrote. It does not enter the week number.

This rule is mechanical on purpose. Three Lines does not read the sentences for tone, and it does not ask whether the day felt light or heavy. It is a line log, not a mood treatment. The gold rule above the numbers is a mark on the page. It is not a score.

If you later fill the blank line, the sheet becomes complete. The filed count does not change by itself. THREE_COUNT has to run again, and the countEnabled flag has to be on, before the week file is rewritten.`,
  },
  {
    slug: "the-week-file-skips-a-short-day",
    title: "The week file skips a short day",
    excerpt: "Monday to Sunday is the window. Complete days inside it are counted. A day that stops at two lines is kept and left out of the number.",
    authorName: "Nia Calder",
    content: `The current week starts on Monday and ends on Sunday. THREE_COUNT looks at the line sheets whose calendar day falls inside that window for one member. It counts a sheet only when line one, line two, and line three are all non-empty after trimming.

An incomplete day is not counted. In the house ledger that ships with this install, four days in the current week have three sentences each. A fifth day has two sentences and an empty third line. The job files 4.

Last week is not mixed in. If you keep an older sheet, it remains on the calendar and in the CSV. It is outside this Monday-to-Sunday window, so it cannot raise the filed count.

The live total on the week page is the number the job would file if it ran now. The filed count is the number last written. They match after a successful job. If you edit a line afterward, the page says the sheets have changed and the filed count is still the old one until THREE_COUNT runs again.

When countEnabled is off, the job fails and does not write a number. The previous filed count, if there is one, stays where it is.`,
  },
  {
    slug: "the-gold-rule-is-a-mark-not-a-score",
    title: "The gold rule is a mark, not a score",
    excerpt: "Cream paper, one gold rule, then the three lines. The mark does not mean a feeling, a streak, or a treatment plan.",
    authorName: "Jules Adeyemi",
    content: `The page is cream in the light theme and a deep ink in the dark theme. One gold rule sits above the three numbered lines. That is the whole mark. There is no second bar for mood, no colour for how the day went, and no advice under the third line.

People sometimes expect a journal to interpret them. This desk refuses that job. You write short sentences about what you want to keep: a latch that needed a screw, a letter filed in a drawer, a train that ran late. The sentences can be ordinary. Ordinary is enough.

Staff can help with accounts, the journal, and the job queue. Staff cannot edit roles or delete users. Those actions are refused on the server for anyone who is not an admin.

Notices, when you leave them on, repeat the filed count inside the desk. They are not email. There is no checkout, no upload, and no model writing the lines for you. The CSV is the same sentences you saved, plus whether the day was complete.`,
  },
] as const;
