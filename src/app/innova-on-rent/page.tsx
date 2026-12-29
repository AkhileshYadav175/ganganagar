import VehicleDetail from "@/components/pages/VehicleDetail";
import { vehicles } from "@/lib/vehicles";
import { pageMeta } from "@/lib/seo";

const v = vehicles["innova-on-rent"];

export const metadata = pageMeta({
  title: v.metaTitle,
  description: v.metaDescription,
  path: "/innova-on-rent/",
  ogTitle: "Innova & 7-Seater on Rent in Sri Ganganagar",
});

export default function Page() {
  return <VehicleDetail slug="innova-on-rent" />;
}
