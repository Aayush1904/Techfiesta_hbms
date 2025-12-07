"use client";
import TextAnimation from "@/components/ui/scroll-text";
import ScrollBaseAnimation from "@/components/ui/scroll-text-marque";
import React from "react";

function AboutPage() {
  return (
    <div className="bg-white">
      <div className="h-[500px] grid place-content-center px-4">
        <ScrollBaseAnimation
          delay={500}
          baseVelocity={-3}
          clasname="font-bold tracking-[-0.07em] leading-[90%] text-zinc-900"
        >
          Transforming Healthcare
        </ScrollBaseAnimation>
        <ScrollBaseAnimation
          delay={500}
          baseVelocity={3}
          clasname="font-bold tracking-[-0.07em] leading-[90%] text-blue-600"
        >
          One Bed at a Time
        </ScrollBaseAnimation>
      </div>

      <div className="h-[80vh] flex flex-col justify-center items-center text-center">
        <TextAnimation
          text="Hospital Bed Management System"
          variants={{
            hidden: { filter: "blur(10px)", opacity: 0, y: 20 },
            visible: {
              filter: "blur(0px)",
              opacity: 1,
              y: 0,
              transition: { ease: "linear" },
            },
          }}
          classname="xl:text-8xl text-7xl max-w-2xl mx-auto font-medium capitalize"
        />
      </div>

      <div className="h-[80vh] flex items-center text-left px-8">
        <TextAnimation
          as="p"
          letterAnime={true}
          text="Streamline healthcare operations with intelligent bed management ✨"
          classname="text-6xl max-w-3xl lowercase"
          variants={{
            hidden: { filter: "blur(4px)", opacity: 0, y: 20 },
            visible: {
              filter: "blur(0px)",
              opacity: 1,
              y: 0,
              transition: {
                duration: 0.2,
              },
            },
          }}
        />
      </div>

      <div className="h-[80vh] flex justify-center items-center text-right px-8">
        <TextAnimation
          text="Real-time availability & smart allocation"
          direction="right"
          classname="text-7xl max-w-2xl ml-auto capitalize"
        />
      </div>

      <div className="h-[80vh] flex justify-center items-center text-center">
        <TextAnimation
          text="Improving patient care through technology"
          direction="down"
          lineAnime={true}
          classname="text-7xl max-w-2xl mx-auto capitalize"
        />
      </div>

      <div className="min-h-screen flex flex-col justify-center items-center text-center px-8 py-20 bg-gradient-to-b from-white to-blue-50">
        <div className="max-w-4xl">
          <h2 className="text-5xl font-bold text-zinc-900 mb-8">Our Mission</h2>
          <p className="text-2xl text-zinc-700 mb-12 leading-relaxed">
            To revolutionize hospital bed management through intelligent,
            real-time tracking and allocation systems that improve patient
            outcomes and optimize operational efficiency.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="p-8 bg-white rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold text-blue-600 mb-4">
                Real-Time Tracking
              </h3>
              <p className="text-zinc-600">
                Monitor bed occupancy and availability across all departments
                instantly.
              </p>
            </div>

            <div className="p-8 bg-white rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold text-green-600 mb-4">
                Smart Allocation
              </h3>
              <p className="text-zinc-600">
                Optimize bed distribution based on patient needs and department
                capacity.
              </p>
            </div>

            <div className="p-8 bg-white rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold text-purple-600 mb-4">
                Data Analytics
              </h3>
              <p className="text-zinc-600">
                Gain insights into hospital operations with comprehensive
                reporting tools.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="h-[80vh] flex justify-center items-center text-center px-8">
        <TextAnimation
          text="Transforming healthcare with innovation"
          direction="down"
          lineAnime={true}
          classname="text-7xl max-w-2xl mx-auto capitalize text-blue-600"
        />
      </div>
    </div>
  );
}

export default AboutPage;
