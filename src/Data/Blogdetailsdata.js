import { blogPosts } from "./blogsData";

const articleToc = [
  { id: "red-flag-1", label: "Red Flag 1: They Can't Explain Their Quality Control Process" },
  { id: "red-flag-2", label: "Red Flag 2: Weak File Handling and No Clear Confidentiality Process" },
  { id: "red-flag-3", label: "Red Flag 3: They Cannot Scale With You" },
  { id: "red-flag-4", label: "Red Flag 4: Pricing Is Unclear Until You Are Already Committed" },
  { id: "red-flag-5", label: "Red Flag 5: No Free Trial or Sample Option" },
  { id: "vetting-checklist", label: "The Vetting Checklist: 5 Questions to Ask Before You Sign Anything" },
  { id: "stop-gambling", label: "Stop Gambling With Your Image Quality" },
];


const articleContent = [
  {
    type: "paragraph",
    text: "Some providers are excellent. Many are not. The gap between a quick fix and a reliable long-term partner usually only shows up when something breaks. Before you outsource photo editing, run through the five red flags below. Each one highlights a risk that can cost ecommerce teams time, money, and trust.",
  },
  {
    type: "heading",
    id: "red-flag-1",
    text: "Red Flag 1: They Can't Explain Their Quality Control Process",
  },
  {
    type: "paragraph",
    text: "Ask any retouching company how quality is checked before delivery. If the answer is vague, that tells you a lot.",
  },
  {
    type: "image",
    src: "/assets/images/Blogsimg/blogdetails.png",
    alt: "Infographic showing five photo retouching red flags: poor quality control, poor file handling, unable to scale, unclear pricing, and no sample trial option",
  },
  {
    type: "paragraph",
    text: "A professional service should be able to explain the process clearly – who edits the image, who reviews it, and what happens before delivery.",
  },
  {
    type: "heading",
    id: "red-flag-2",
    text: "Red Flag 2: Weak File Handling and No Clear Confidentiality Process",
  },
  {
    type: "paragraph",
    text: "If a company can't tell you where your original files go, how long they're kept, or who has access, that's a confidentiality risk you shouldn't ignore.",
  },
  {
    type: "heading",
    id: "red-flag-3",
    text: "Red Flag 3: They Cannot Scale With You",
  },
  {
    type: "paragraph",
    text: "A small batch today might be a few thousand images next quarter. Ask upfront how the team handles volume spikes before you're locked into a contract.",
  },
  {
    type: "heading",
    id: "red-flag-4",
    text: "Red Flag 4: Pricing Is Unclear Until You Are Already Committed",
  },
  {
    type: "paragraph",
    text: "Transparent, per-image pricing should be available before you sign anything. Hidden tiers and vague quotes are a sign to walk away.",
  },
  {
    type: "heading",
    id: "red-flag-5",
    text: "Red Flag 5: No Free Trial or Sample Option",
  },
  {
    type: "paragraph",
    text: "A confident retoucher will happily edit a sample image so you can judge quality before committing to a full batch.",
  },
  {
    type: "heading",
    id: "vetting-checklist",
    text: "The Vetting Checklist: 5 Questions to Ask Before You Sign Anything",
  },
  {
    type: "paragraph",
    text: "Walk into any vendor conversation with these five questions ready, and the red flags above will surface on their own.",
  },
  {
    type: "heading",
    id: "stop-gambling",
    text: "Stop Gambling With Your Image Quality",
  },
  {
    type: "paragraph",
    text: "Choosing a retouching partner is a business decision, not just a design one. Vet carefully, ask direct questions, and don't settle for vague answers.",
  },
];

const articleTags = [
  "Ecommerce photography",
  "Outsourcing",
  "Photo retouching",
  "Product photography",
];


export const blogDetailsData = blogPosts.reduce((acc, post) => {
  acc[post.id] = {
    ...post,
    description:
      "Picking the wrong photo retouching company costs more than the invoice. Use these five red flags to vet any retouching agency before you commit",
    toc: articleToc,
    content: articleContent,
    tags: articleTags,
  };
  return acc;
}, {});