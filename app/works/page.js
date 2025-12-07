"use client";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Component } from "lucide-react";
import { useRef } from "react";
import { TimelineAnimation } from "@/components/ui/timeline-animation";

export const sectionData = [
  {
    id: "bed-management",
    name: "Bed Management",
    url: "/works/bed-management",
    blocks: 18,
    des: "Manage hospital beds efficiently across all departments.",
    imgSrc:
      "https://images.pexels.com/photos/3807517/pexels-photo-3807517.jpeg?auto=compress&cs=tinysrgb&w=1600",
  },
  {
    id: "patient-tracking",
    name: "Patient Tracking",
    url: "/works/patient-tracking",
    blocks: 8,
    des: "Real-time patient location and status tracking system.",
    imgSrc:
      "https://images.pexels.com/photos/7974065/pexels-photo-7974065.jpeg?auto=compress&cs=tinysrgb&w=1600",
  },
  {
    id: "staff-management",
    name: "Staff Management",
    url: "/works/staff-management",
    blocks: 12,
    des: "Organize and schedule medical staff efficiently.",
    imgSrc:
      "https://images.pexels.com/photos/8460010/pexels-photo-8460010.jpeg?auto=compress&cs=tinysrgb&w=1600",
  },
  {
    id: "department-overview",
    name: "Department Overview",
    url: "/works/department-overview",
    blocks: 7,
    des: "Get comprehensive departmental insights and analytics.",
    imgSrc:
      "https://images.pexels.com/photos/5632399/pexels-photo-5632399.jpeg?auto=compress&cs=tinysrgb&w=1600",
  },
  {
    id: "emergency-alerts",
    name: "Emergency Alerts",
    url: "/works/emergency-alerts",
    blocks: 14,
    des: "Critical alerts and notifications for emergencies.",
    imgSrc:
      "https://images.pexels.com/photos/3807517/pexels-photo-3807517.jpeg?auto=compress&cs=tinysrgb&w=1600",
  },
  {
    id: "bed-availability",
    name: "Bed Availability",
    url: "/works/bed-availability",
    blocks: 8,
    des: "Check real-time bed availability across wards.",
    imgSrc:
      "https://images.pexels.com/photos/7974065/pexels-photo-7974065.jpeg?auto=compress&cs=tinysrgb&w=1600",
  },
  {
    id: "maintenance-logs",
    name: "Maintenance Logs",
    url: "/works/maintenance-logs",
    blocks: 16,
    des: "Track and manage equipment maintenance schedules.",
    imgSrc:
      "https://images.pexels.com/photos/8460010/pexels-photo-8460010.jpeg?auto=compress&cs=tinysrgb&w=1600",
  },
  {
    id: "reports-analytics",
    name: "Reports & Analytics",
    url: "/works/reports-analytics",
    blocks: 6,
    des: "Comprehensive reporting and data analytics dashboard.",
    imgSrc:
      "https://images.pexels.com/photos/5632399/pexels-photo-5632399.jpeg?auto=compress&cs=tinysrgb&w=1600",
  },
  {
    id: "billing-system",
    name: "Billing System",
    url: "/works/billing-system",
    blocks: 13,
    des: "Manage billing, payments, and financial records.",
    imgSrc:
      "https://images.pexels.com/photos/3807517/pexels-photo-3807517.jpeg?auto=compress&cs=tinysrgb&w=1600",
  },
];

function WorksPage() {
  const timelineRef = useRef(null);
  const revealVariants = {
    visible: (i) => ({
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
      transition: {
        delay: i * 0.4,
        duration: 0.5,
      },
    }),
    hidden: {
      filter: "blur(10px)",
      y: -20,
      opacity: 0,
    },
  };

  return (
    <main ref={timelineRef}>
      <div className="lg:container lg:px-0 px-3 mx-auto mt-0 ">
        <div className="w-full ">
          <section className="xl:mr-0 mr-3 mt-16 w-full">
            <TimelineAnimation
              as="article"
              animationNum={2}
              timelineRef={timelineRef}
              customVariants={revealVariants}
              className="flex md:flex-row flex-col gap-4 justify-between mb-4 mt-0 rounded-lg dark:from-black/40 to-blue-100 to-100% from-zinc-100 border backdrop-blur-md p-6 2xl:w-[90%] mx-auto relative"
            >
              <div className="absolute bottom-0 left-0 right-0 top-0 z-10 w-full h-full bg-[repeating-linear-gradient(135deg,#475aff33_0px_1px,transparent_1px_15px)] mask-[radial-gradient(ellipse_50%_135%_at_93%_0%,#000_55%,transparent_100%)]"></div>
              <div className="space-y-2 rounded-md dark:text-white text-black">
                <span className="text-sm text-gray-600">works/features</span>
                <h1
                  className={cn(
                    "mb-0 flex scroll-m-20 not-prose items-center lg:text-3xl text-2xl gap-2 font-medium tracking-tight"
                  )}
                >
                  <div className="lg:w-10 w-8 lg:h-10  h-8 bg-blue-600 grid place-content-center text-white rounded-lg">
                    <Component />
                  </div>
                  Hospital Management Features
                </h1>
                <p className="sm:text-sm text-xs text-primary/70">
                  Comprehensive solutions for efficient hospital bed management
                  and patient care.
                </p>
              </div>
              <div className="text-right max-w-lg z-20 space-y-2">
                <p className="text-sm text-primary font-medium">
                  Streamline your hospital operations with our <br /> advanced
                  management system.
                </p>
                <a
                  href="#"
                  className="bg-blue-600 w-fit ml-auto text-white shadow-md shadow-blue-500 px-4 py-2 rounded-lg hover:shadow-blue-600 transition flex items-center justify-center gap-2"
                >
                  Get Started
                </a>
                <p className="text-xs text-muted-foreground mt-1">
                  Trusted by hospitals worldwide.
                </p>
              </div>
            </TimelineAnimation>

            <div className="grid grid-cols-2 lg:grid-cols-3 2xl:grid-cols-3 gap-6 py-16">
              {sectionData.map((block, index) => (
                <TimelineAnimation
                  as="div"
                  animationNum={2 + index}
                  timelineRef={timelineRef}
                  customVariants={revealVariants}
                  key={block.id}
                  className="relative group no-underline  dark:bg-neutral-900 bg-neutral-200 sm:p-4 p-2 rounded-lg border dark:border-neutral-800 border-neutral-300 cursor-pointer hover:shadow-lg transition-all"
                >
                  <Image
                    src={block.imgSrc}
                    alt={block.name}
                    width={400}
                    height={400}
                    className="rounded-lg w-full object-cover aspect-video"
                  />
                  <h3 className="mt-2  md:text-lg text-xs font-medium">
                    {block.name} ({block.blocks})
                  </h3>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                    {block.des}
                  </p>
                </TimelineAnimation>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

export default WorksPage;
