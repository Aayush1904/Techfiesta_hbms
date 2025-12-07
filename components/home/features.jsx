'use client';
import { useMemo, useState } from 'react';
import { utils } from 'swapy';
import { SwapyItem, SwapyLayout, SwapySlot } from '@/components/ui/swapy';
import { Heart, PlusCircle } from 'lucide-react';

export function BedOccupancyCard() {
  return (
    <div className="bg-blue-600 rounded-xl h-full p-6 flex flex-col justify-center items-center text-center shadow-md">
      <div className="flex gap-2">
        <h2 className="text-white 2xl:text-5xl text-3xl font-bold mb-2">
          287
        </h2>
        <div className="text-white flex items-center gap-1 mb-1">
          <span className="text-xl">
            <Heart className="fill-white" size={24} />
          </span>
        </div>
      </div>
      <p className="text-white font-medium">Total Beds</p>
      <p className="text-white/80 text-sm">Hospital Wide</p>
    </div>
  );
}

export function AvailableBedsCard() {
  return (
    <div className="bg-green-600 rounded-xl h-full p-6 flex flex-col justify-center shadow-md">
      <p className="text-white mb-1 font-medium">Available Beds</p>
      <h2 className="text-white 2xl:text-6xl text-4xl font-bold leading-none">
        45
      </h2>
      <p className="text-green-200 font-medium mt-2">Ready for admission</p>
    </div>
  );
}

export function DoctorsCard() {
  return (
    <div className="bg-indigo-100 rounded-xl p-6 h-full  flex flex-col justify-between relative overflow-hidden shadow-md">
      <div className="bg-indigo-300 text-black font-medium px-4 py-2 rounded-xl inline-block mb-4 max-w-fit">
        Medical Staff on Duty
      </div>
      <div>
        <p className="font-bold text-gray-800">Active Doctors</p>
        <div className="flex items-end gap-2">
          <span className="text-6xl font-bold text-gray-900">24</span>
          <span className="text-green-500 font-medium mb-1">+3 shifts</span>
        </div>
      </div>
    </div>
  );
}

export function EmergencyCard() {
  return (
    <div className="bg-red-300 rounded-xl h-full p-4 relative overflow-hidden shadow-md">
      <div className="bg-gray-900 text-red-200 text-lg font-medium px-4 py-2 rounded-lg inline-block mb-4 w-full">
        <p>Emergency Care</p>
        <p>24/7 Support</p>
        <p>Available</p>
      </div>
      <div className="flex  gap-2 h-20">
        <div className="w-full rounded-xl bg-red-400  overflow-hidden"></div>
        <div className="w-full rounded-xl bg-orange-200  overflow-hidden ml-4"></div>
      </div>
    </div>
  );
}

export function HospitalLogoCard() {
  return (
    <div className="bg-cyan-200 rounded-xl h-full p-6 flex flex-col items-center justify-center shadow-md">
      <div className="w-16 h-16 mb-4">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <circle cx="33" cy="33" r="25" fill="rgb(220, 38, 38)" />
          <circle cx="67" cy="33" r="25" fill="rgb(239, 68, 68)" />
          <circle cx="50" cy="67" r="25" fill="rgb(127, 29, 29)" />
        </svg>
      </div>
      <h2 className="2xl:text-3xl text-xl font-bold text-gray-900">
        HBMS
      </h2>
    </div>
  );
}

export function PatientTrustCard() {
  return (
    <div className="bg-purple-600 rounded-xl h-full p-4 flex flex-col justify-center items-center text-white shadow-lg">
      <h3 className="text-2xl font-bold mb-2">Patients Served</h3>
      <p className="text-3xl font-bold mb-4">10K+</p>

      <div className="flex -space-x-2 mb-4">
        <div className="w-10 h-10 rounded-xl overflow-hidden border-2 border-purple-600 bg-gray-200"></div>
        <div className="w-10 h-10 rounded-xl overflow-hidden border-2 border-purple-600 bg-gray-200"></div>
        <div className="w-10 h-10 rounded-xl overflow-hidden border-2 border-purple-600 bg-gray-200"></div>
        <div className="w-10 h-10 rounded-xl overflow-hidden border-2 border-purple-600 bg-gray-200"></div>
        <div className="w-10 h-10 rounded-xl bg-green-500 border-2 border-purple-600 flex items-center justify-center">
          <PlusCircle className="w-5 h-5 text-white" />
        </div>
      </div>

      <p className="text-sm">Trusted Healthcare Partners</p>
    </div>
  );
}

export function TechnologyCard() {
  return (
    <div className="bg-amber-200 rounded-xl h-full p-6 col-span-1 shadow-md">
      <h2 className="text-3xl font-bold mb-1 text-gray-900">Tech Stack</h2>
      <p className="mb-6 text-gray-700">Next.js, React</p>

      <div className="flex gap-3 mt-4">
        <div className="w-12 h-12 bg-gray-800 rounded-md"></div>
        <div className="w-12 h-12 bg-blue-400 rounded-md"></div>
        <div className="w-12 h-12 bg-green-400 rounded-md"></div>
        <div className="w-12 h-12 bg-purple-300 rounded-md"></div>
      </div>
    </div>
  );
}

export function HealthcareCard() {
  return (
    <div className="bg-teal-600 text-white rounded-xl h-full p-6 flex flex-col justify-between relative shadow-md">
      <p className="text-2xl font-bold">We Care For</p>
      <p className="text-2xl font-bold">Your Health</p>
    </div>
  );
}

export function SystemStatsCard() {
  return (
    <div className="bg-yellow-200 rounded-xl h-full p-6 shadow-lg">
      <h3 className="text-xl font-bold mb-4 text-neutral-950">System Status</h3>
      <h2 className="text-3xl font-bold mb-6 text-neutral-800">99.9%</h2>

      <div className="bg-black text-white rounded-lg p-4 shadow-xs">
        <div className="flex justify-between text-sm mb-2">
          <span>Uptime</span>
          <span>Performance</span>
        </div>
        <div className="flex justify-between font-medium">
          <span>Excellent</span>
          <span>Optimal</span>
        </div>
      </div>
    </div>
  );
}

const initialItems = [
  {
    id: '1',
    title: '1',
    widgets: <BedOccupancyCard />,
    className: 'lg:col-span-4 sm:col-span-7 col-span-12',
  },
  {
    id: '2',
    title: '2',
    widgets: <AvailableBedsCard />,
    className: 'lg:col-span-3 sm:col-span-5 col-span-12',
  },
  {
    id: '3',
    title: '3',
    widgets: <HealthcareCard />,
    className: 'lg:col-span-5 sm:col-span-5 col-span-12',
  },
  {
    id: '4',
    title: '4',
    widgets: <DoctorsCard />,
    className: 'lg:col-span-5 sm:col-span-7 col-span-12',
  },
  {
    id: '5',
    title: '5',
    widgets: <HospitalLogoCard />,
    className: 'lg:col-span-4 sm:col-span-6 col-span-12',
  },
  {
    id: '6',
    title: '6',
    widgets: <TechnologyCard />,
    className: 'lg:col-span-3 sm:col-span-6 col-span-12',
  },
  {
    id: '7',
    title: '7',
    widgets: <EmergencyCard />,
    className: 'lg:col-span-4 sm:col-span-5 col-span-12',
  },
  {
    id: '8',
    title: '8',
    widgets: <PatientTrustCard />,
    className: 'lg:col-span-4 sm:col-span-7 col-span-12',
  },
  {
    id: '9',
    title: '9',
    widgets: <SystemStatsCard />,
    className: 'lg:col-span-4 sm:col-span-12 col-span-12',
  },
];

function DefaultSwapy() {
  const [slotItemMap, setSlotItemMap] = useState(
    utils.initSlotItemMap(initialItems, 'id')
  );
  const slottedItems = useMemo(
    () => utils.toSlottedItems(initialItems, 'id', slotItemMap),
    [initialItems, slotItemMap]
  );
  return (
    <SwapyLayout
      id="swapy"
      className="w-full"
      config={{
        swapMode: 'hover',
      }}
      onSwap={(event) => {
        console.log('Swap detected!', event.newSlotItemMap.asArray);
      }}
    >
      <div className="grid w-full  grid-cols-12 gap-2 md:gap-6 py-4">
        {slottedItems.map(({ slotId, itemId }) => {
          const item = initialItems.find((i) => i.id === itemId);
          return (
            <SwapySlot
              key={slotId}
              className={`swapyItem rounded-lg h-64 ${item?.className}`}
              id={slotId}
            >
              <SwapyItem
                id={itemId}
                className="relative rounded-lg w-full h-full 2xl:text-xl text-sm"
                key={itemId}
              >
                {item?.widgets}
              </SwapyItem>
            </SwapySlot>
          );
        })}
      </div>
    </SwapyLayout>
  );
}

export default DefaultSwapy;
