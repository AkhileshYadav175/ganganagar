import VehicleDetail from "@/components/pages/VehicleDetail";
import { vehicles } from "@/lib/vehicles";
import { pageMeta } from "@/lib/seo";

const v = vehicles["force-urbania-on-rent"];

export const metadata = pageMeta({
  title: v.metaTitle,
  description: v.metaDescription,
  path: "/force-urbania-on-rent/",
  ogTitle: `${v.titleLead} ${v.titleAccent}`,
});

export default function Page() {
  return <VehicleDetail slug="force-urbania-on-rent" />;
}
