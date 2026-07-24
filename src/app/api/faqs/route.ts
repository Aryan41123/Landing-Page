import { NextResponse } from "next/server";

export async function GET() {
  const faqs = [
    {
      question: "What is Accredian Enterprise?",
      answer: "Accredian Enterprise is a specialized suite of programs designed to help organizations upskill their workforce in product management, data science, and technology leadership.",
    },
    {
      question: "How long are the enterprise programs?",
      answer: "Our enterprise programs range from intensive 4-week workshops to comprehensive 6-month transformational journeys, tailored to your organization's specific needs.",
    },
    {
      question: "Can the curriculum be customized for our industry?",
      answer: "Yes, we work closely with your leadership team to integrate industry-specific case studies, challenges, and tools into the curriculum to ensure maximum relevance and immediate application.",
    },
    {
      question: "How do you measure the ROI of the training?",
      answer: "We use a multi-tiered evaluation approach, tracking engagement, skill acquisition through assessments, and ultimately, the application of new skills to real-world business problems via capstone projects.",
    },
    {
      question: "Do you offer post-program support?",
      answer: "Absolutely. We provide continuous learning resources, alumni networks, and optional post-program coaching to ensure the newly acquired skills are retained and implemented effectively.",
    },
  ];

  return NextResponse.json({ success: true, data: faqs });
}
