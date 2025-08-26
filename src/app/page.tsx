import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ClipboardList, CreditCard, Clock } from "lucide-react";
import { Footer } from "@/components/Footer";
import { TestimonialSection } from "@/components/TestimonialSection";

interface Feature {
  image: React.ReactNode;
  title: string;
  subtitle: string;
  description: string;
}

interface HowItWorks {
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string;
}

const howItWorks: HowItWorks[] = [
  {
    icon: <CreditCard className="w-8 h-8 opacity-50" />,
    title: "Subscribe",
    description: "Subscribe to a plan & request as many designs as you’d like.",
    color: "bg-yellow-900/20"
  },
  {
    icon: <ClipboardList className="w-8 h-8 opacity-50" />,
    title: "Request",
    description: "Request whatever you'd like, from mobile apps to logos, presentations and more.",
    color: "bg-sky-200"
  },
  {
    icon: <Clock className="w-8 h-8 opacity-50" />,
    title: "Receive",
    description: "Receive your design within two business days on average.",
    color: "bg-gray-200"
  }
];

const features: Feature[] = [
  {
    image: <Image src="/design1.png" alt="Async design workflow" width={1200} height={600} />,
    title: "Async. No Calls.",
    subtitle: "Designs without the meetings",
    description: "Submit requests and get updates all through your portal. No calls required."
  },
  {
    image: <Image src="/design2.png" alt="Fast design turnaround" width={1200} height={600} />,
    title: "48-Hour Turnarounds",
    subtitle: "Fast and reliable delivery",
    description: "Receive a meaningful first version of your design within two business days."
  },
  {
    image: <Image src="/design3.png" alt="Dedicated designer with network" width={1200} height={600} />,
    title: "Lead Designer + Network",
    subtitle: "One owner, many hands",
    description: "Work with a senior lead designer backed by a network of specialists to scale your design output."
  }
];

function FeaturesSection() {
  return (
    <div className="flex flex-col gap-16 w-full">
      {features.map((feature) => (
        <FeatureCard key={feature.title} feature={feature} />
      ))} 
    </div>
  )
}

function FeatureCard({ feature }: { feature: any }) {
  return (
    <div className="flex flex-col gap-4">
      <div className="mb-16 md:h-150 w-full object-cover overflow-hidden">
        {feature.image} 
      </div>
      <div className="text-4xl font-medium">{feature.title}</div>
      <div className="text-4xl opacity-50 font-medium">{feature.subtitle}</div>
      <div>
        {feature.description}
      </div>
      <div className="text-2xl">
        <Button variant="outline">
          Book A Call
        </Button>
      </div>
    </div>
  )
}

function HowItWorksSection() {
  return (
    <div className="flex flex-col md:flex-row gap-4 w-full">
      {howItWorks.map((item) => (
        <div key={item.title} className={`py-4 h-96 flex flex-col justify-between w-full md:w-1/3 p-4 ${item.color}`}>
          {item.icon}
          <div className="flex flex-col gap-2">
            <div className="text-2xl font-medium">{item.title}</div>
            <div className="font-medium">{item.description}</div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default function Home() {
  return (
    <div className="bg-white p-8 flex flex-col gap-24 max-w-7xl mx-auto">
      <div className="w-full h-16 flex items-center justify-between">
        <div className="text-2xl font-bold">DESMO</div>
        <Button variant="outline">
          Book A Call
        </Button>
      </div>
      {/* Header */}
      <div className="flex flex-col gap-4">
        <div className="text-6xl font-medium">Design the way it should be</div>
        <div className="text-6xl font-medium opacity-50">A subscription design partner to power your business</div> 
        <div className="py-4">
          <Button>
            Book A Call
          </Button>
          <div className="pt-2 text-sm opacity-50">Retainers starting at $4,999 / month</div>
        </div>
      </div>
      <HowItWorksSection />
      <FeaturesSection/>
      <TestimonialSection />
      <Footer />
    </div>
  );
}
