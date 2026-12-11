export type Section = {
  id: string;
  num: string;
  title: string;
  short: string;
  group: "Foundations" | "ACL Types & Syntax" | "Labs" | "Review";
};

export const sections: Section[] = [
  { id: "outcomes", num: "1", title: "Learning Outcomes", short: "Learning Outcomes", group: "Foundations" },
  { id: "introduction", num: "2", title: "Introduction to ACLs", short: "Introduction", group: "Foundations" },
  { id: "processing", num: "3", title: "How an ACL Processes Packets", short: "Packet Processing", group: "Foundations" },
  { id: "terminology", num: "4", title: "Important ACL Terminology", short: "Terminology", group: "Foundations" },
  { id: "types", num: "5", title: "Types of IPv4 ACLs", short: "ACL Types", group: "ACL Types & Syntax" },
  { id: "wildcard", num: "6", title: "Understanding Wildcard Masks", short: "Wildcard Masks", group: "ACL Types & Syntax" },
  { id: "ports", num: "7", title: "TCP/UDP Port Numbers", short: "Port Numbers", group: "ACL Types & Syntax" },
  { id: "direction", num: "8", title: "ACL Direction: In and Out", short: "Direction", group: "ACL Types & Syntax" },
  { id: "process", num: "9", title: "Cisco IOS ACL Configuration Process", short: "Configuration Process", group: "ACL Types & Syntax" },
  { id: "lab1", num: "10", title: "Lab 1 — Standard ACL", short: "Lab 1: Standard ACL", group: "Labs" },
  { id: "lab2", num: "11", title: "Lab 2 — Extended ACL", short: "Lab 2: Extended ACL", group: "Labs" },
  { id: "lab3", num: "12", title: "Lab 3 — Named Standard ACL", short: "Lab 3: Named ACL", group: "Labs" },
  { id: "verify", num: "13", title: "ACL Verification Commands", short: "Verification Commands", group: "Labs" },
  { id: "editing", num: "14", title: "Editing, Deleting & Reordering", short: "Editing & Reordering", group: "Labs" },
  { id: "troubleshooting", num: "15", title: "Common ACL Mistakes", short: "Troubleshooting", group: "Review" },
  { id: "bestpractices", num: "16", title: "ACL Design Best Practices", short: "Best Practices", group: "Review" },
  { id: "compare", num: "17", title: "Standard vs Extended Summary", short: "Comparison Table", group: "Review" },
  { id: "questions", num: "18", title: "Review Questions", short: "Review Questions", group: "Review" },
  { id: "assessment", num: "19", title: "Practical Assessment", short: "Assessment", group: "Review" },
  { id: "answers", num: "20", title: "Suggested Answers", short: "Suggested Answers", group: "Review" },
  { id: "glossary", num: "21", title: "Glossary", short: "Glossary", group: "Review" },
  { id: "takeaways", num: "22", title: "Final Takeaways", short: "Final Takeaways", group: "Review" },
];

export const groups: Section["group"][] = [
  "Foundations",
  "ACL Types & Syntax",
  "Labs",
  "Review",
];
