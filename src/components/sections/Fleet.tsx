import Link from "next/link";
import { ArrowRight } from "@/components/ui/icons";
import SectionHeading from "@/components/ui/SectionHeading";
import FleetCards from "./FleetCards";
import VehicleChooser from "./VehicleChooser";

export default function Fleet() {
  return (
    <section id="fleet" className="container-x mt-24 sm:mt-32">
      <SectionHeading
        eyebrow="Our fleet"
        title={
          <>
            One operator for every group size, <span className="text-saffron-600">4 to 26 seats</span>
          </>
        }
        text="Tell us how many people and how much luggage you have, and we'll match the vehicle. All rides are chauffeur-driven."
        action={
          <Link href="/fleet/" className="btn btn-outline group w-fit">
            Compare all vehicles
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        }
      />

      <div className="mt-12 grid gap-5 lg:grid-cols-[1fr_360px]">
        <FleetCards />
        <div className="order-first lg:sticky lg:top-24 lg:order-none lg:self-start">
          <VehicleChooser />
        </div>
      </div>
    </section>
  );
}
