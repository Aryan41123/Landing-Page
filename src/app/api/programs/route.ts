import { NextResponse } from "next/server";

export async function GET() {
  const programs = [
    {
      id: "pm-exec",
      title: "Executive Product Management",
      description: "Designed for senior leaders to drive product strategy and innovation at scale.",
      duration: "6 Months",
      format: "Online + Live Mentorship",
      icon: "TrendingUp",
    },
    {
      id: "ds-pro",
      title: "Data Science for Enterprise",
      description: "Upskill your analytics team with advanced machine learning and AI capabilities.",
      duration: "4 Months",
      format: "Blended Learning",
      icon: "Database",
    },
    {
      id: "tech-lead",
      title: "Technology Leadership",
      description: "Transform your senior engineers into effective engineering managers and directors.",
      duration: "3 Months",
      format: "Live Workshops",
      icon: "Cpu",
    },
    {
      id: "agile-trans",
      title: "Agile Transformation",
      description: "Equip your teams with the frameworks needed to deliver value faster and more reliably.",
      duration: "8 Weeks",
      format: "Interactive Cohort",
      icon: "RefreshCw",
    },
  ];

  return NextResponse.json({ success: true, data: programs });
}
