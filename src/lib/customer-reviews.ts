export type CustomerReview = {
  id: string;
  topic: string;
  quote: string;
  status: "sample" | "approved";
  attribution?: string;
};
// Only change status after receiving permission to publish genuine feedback.
export const customerReviews: CustomerReview[] = [
  {
    id: "parts",
    topic: "Generator spare parts",
    status: "sample",
    quote:
      "We needed replacement generator parts but were unsure which specifications to request. Attestar helped us organise the part details and understand what to confirm before purchasing.",
  },
  {
    id: "filters",
    topic: "Filter identification",
    status: "sample",
    quote:
      "Attestar helped us check a filter part number and explained why compatibility needed confirmation. The guidance made it easier to ask for the right replacement.",
  },
  {
    id: "oil",
    topic: "Engine oil guidance",
    status: "sample",
    quote:
      "We were looking for generator maintenance products and needed help choosing engine oil. The team explained which equipment details to share before confirming the oil specification.",
  },
  {
    id: "battery",
    topic: "Starter battery selection",
    status: "sample",
    quote:
      "Rather than guessing which starter battery to buy, we asked Attestar for guidance. Having a clear list of details to check made the selection process more straightforward.",
  },
  {
    id: "training",
    topic: "Repair training enquiries",
    status: "sample",
    quote:
      "Our training enquiry focused on generator repair and maintenance. Attestar helped us clarify the topics we wanted to learn and the questions to ask about schedules.",
  },
  {
    id: "support",
    topic: "Product assistance",
    status: "sample",
    quote:
      "We had several questions about generator components. Being able to discuss our requirements together made it easier to explain what we needed and agree on the next checks.",
  },
];
