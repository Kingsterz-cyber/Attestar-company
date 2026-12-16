import { Link } from "@tanstack/react-router";
import { whatsappUrl } from "../lib/whatsapp";
import SpotlightCard from "./spotlight-card";
import {
  Activity,
  ArrowUpRight,
  CalendarCheck,
  Gauge,
  MessageCircle,
  PanelsTopLeft,
  RefreshCw,
  Wrench,
} from "lucide-react";

const serviceOptions = [
  {
    icon: Activity,
    title: "Emergency Generator Repair",
    description:
      "Fast troubleshooting when a generator will not start, shuts down unexpectedly or loses power during an outage.",
  },
  {
    icon: CalendarCheck,
    title: "Scheduled Servicing & Filter Changes",
    description:
      "Routine oil changes, fuel and air filter replacement, fluid checks and safety inspections to help prevent sudden breakdowns.",
  },
  {
    icon: PanelsTopLeft,
    title: "Automatic Power Switching (ATS Panels)",
    description:
      "Automatic transfer switches start your generator and switch power over when the grid supply fails.",
  },
  {
    icon: RefreshCw,
    title: "Alternator Rewinding & Voltage Tuning",
    description:
      "Investigate flickering lights, unstable voltage and winding faults, and tune the AVR (automatic voltage regulator).",
  },
  {
    icon: Gauge,
    title: "Full Load & Power Capacity Testing",
    description:
      "Test generator performance under load and check whether it can safely carry the equipment you need to run.",
  },
  {
    icon: Wrench,
    title: "On-Site Field Troubleshooting & Wiring",
    description:
      "On-site support across Rwanda for panel wiring, safety switches and sensor faults.",
  },
];

export function ServicesGrid() {
  return (
    <section
      id="services"
      className="section services-cards-section"
      aria-labelledby="services-title"
    >
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">ELECTROMECHANICAL SERVICES</span>
            <h2 id="services-title">
              Clear Help for
              <br />
              <em>Your Generator.</em>
            </h2>
          </div>
          <p>
            Choose a service to discuss over WhatsApp or send an enquiry. We’ll confirm the scope
            and next steps with you.
          </p>
        </div>
        <div className="services-card-grid">
          {serviceOptions.map((service, index) => (
            <SpotlightCard
              className="service-option-card"
              key={service.title}
              theme="dark"
              spotlightColor="#ffffff"
              intensity={0.15}
              spotlightSize={240}
              softness={0.7}
              shape="circle"
              borderGlow={0.6}
              proximity={80}
              smoothing={0.3}
              grain={0}
              ambient={false}
              flare
              style={{ animationDelay: `${index * 70}ms` }}
            >
              <div className="service-option-topline">
                <span className="service-option-icon">
                  <service.icon size={23} strokeWidth={1.5} />
                </span>
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <div className="service-option-actions">
                <a
                  href={whatsappUrl(`Hello Attestar, I would like to ask about ${service.title}.`)}
                  target="_blank"
                  rel="noreferrer"
                  className="service-option-action"
                >
                  <MessageCircle size={15} /> WhatsApp
                </a>
                <Link
                  to="/contact"
                  search={{ subject: `Service enquiry: ${service.title}` }}
                  className="service-option-action service-enquiry-action"
                >
                  Enquire <ArrowUpRight size={16} />
                </Link>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
