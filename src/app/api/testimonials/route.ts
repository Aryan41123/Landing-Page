import { NextResponse } from "next/server";

export async function GET() {
  const testimonials = [
    {
      id: "1",
      name: "Sarah Johnson",
      role: "VP of Product",
      company: "TechFlow Solutions",
      content: "Accredian Enterprise transformed our product team's capabilities within months. The tailored curriculum and expert mentorship were exactly what we needed to scale our operations globally.",
      avatarUrl: "https://i.pravatar.cc/150?img=1",
    },
    {
      id: "2",
      name: "Michael Chen",
      role: "CTO",
      company: "Innovate Financial",
      content: "The ROI we've seen from the Enterprise program is outstanding. Our engineering managers are now thinking like product leaders, aligning technical decisions directly with business outcomes.",
      avatarUrl: "https://i.pravatar.cc/150?img=11",
    },
    {
      id: "3",
      name: "Elena Rodriguez",
      role: "Director of HR",
      company: "Global Logistics Inc.",
      content: "Finding a partner that understands the specific challenges of enterprise upskilling is rare. Accredian delivered a seamless experience that our employees genuinely enjoyed and benefited from.",
      avatarUrl: "https://i.pravatar.cc/150?img=5",
    },
  ];

  return NextResponse.json({ success: true, data: testimonials });
}
