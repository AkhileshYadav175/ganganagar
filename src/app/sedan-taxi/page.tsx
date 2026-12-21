import VehicleDetail from "@/components/pages/VehicleDetail";
import { vehicles } from "@/lib/vehicles";
import { pageMeta } from "@/lib/seo";

const v = vehicles["sedan-taxi"];

export const metadata = pageMeta({
  title: v.metaTitle,
  description: v.metaDescription,
  path: "/sedan-taxi/",
  ogTitle: `${v.titleLead} ${v.titleAccent}`,
});

export default function Page() {
  return <VehicleDetail slug="sedan-taxi" />;
}
