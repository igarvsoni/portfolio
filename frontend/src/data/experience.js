export const milestones = [
  [
    "Dec 2026",
    "NeuroSlice-MRI",
    "Documented the synthetic study, how to reproduce it and the limits of the evaluation.",
  ],
  [
    "Apr 2026",
    "ascii-camera",
    "Published the ASCII Camera demo with a QR code for opening it on a phone.",
  ],
  [
    "Apr 2026",
    "InboxPilot",
    "Documented Calendar setup alongside the Gmail extension and mail API.",
  ],
  [
    "Jul 2024",
    "ticketBooking",
    "Built a command-line train booking flow with a separate Java service for seat selection.",
  ],
];
export const research = {
  title: "Comparing segmentation masks",
  body: "Where do two outlines of the same tumour disagree? In NeuroSlice MRI, I use a synthetic brain volume to compare masks by region and inspect differences across slices. Moving one mask by 5 mm makes the effect of alignment visible.",
  scope:
    "The public study uses generated data. It illustrates the comparison method and provides no evidence of clinical performance.",
  link: "https://igarvsoni.github.io/NeuroSlice-MRI/viewer.html#compare",
};
