import type { Metadata } from "next";
import { PageTitle } from "@/components/Sections";
import { ServiceTabs } from "@/components/ServiceTabs";
import { services, servicesIntro } from "@/data/services";

export const metadata: Metadata = {
  title: "Services",
  description: "Product strategy, UX research, UI design, AI prototyping, design systems, and dashboards.",
};

export default function ServicesPage() {
  return (
    <section className="shell">
      <PageTitle>Services</PageTitle>
      <ServiceTabs services={services} intro={servicesIntro} />
    </section>
  );
}
