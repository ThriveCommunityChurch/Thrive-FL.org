import { Metadata } from "next";
import Link from "next/link";
import { rethrowIfOutage } from "../lib/apiOutage";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleQuestion, faMapLocationDot } from "@fortawesome/free-solid-svg-icons";
import CTAButtons from "../components/CTAButtons";
import { getAllEvents } from "../services/eventService";
import { EventSummary } from "../types/events";
import EventsClient from "./EventsClient";

// ISR: Revalidate every 5 minutes (300 seconds)
// This caches the page and refreshes event data periodically
export const revalidate = 300;

export const metadata: Metadata = {
  title: "Events & Gatherings | Thrive Community Church",
  description:
    "Find upcoming events and gatherings at Thrive Community Church in Estero, FL. Join us for worship, community events, and special gatherings.",
  openGraph: {
    title: "Events & Gatherings | Thrive Community Church",
    description: "Find upcoming events and gatherings at Thrive Community Church.",
    url: "https://thrive-fl.org/events",
    images: [
      {
        url: "https://static.thrive-fl.org/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Thrive Community Church",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Events & Gatherings | Thrive Community Church",
    description: "Find upcoming events and gatherings at Thrive Community Church.",
    images: ["https://static.thrive-fl.org/og-image.jpg"],
  },
  alternates: {
    canonical: "https://thrive-fl.org/events",
  },
};

export default async function EventsPage() {
  // Fetch events on the server for SEO
  let initialEvents: EventSummary[] = [];
  try {
    const response = await getAllEvents(false);
    initialEvents = response.Events || [];
  } catch (error) {
    console.error("Failed to fetch events on server:", error);
    rethrowIfOutage(error);
  }

  return (
    <div className="page-wrapper">
      {/* Page Hero Section */}
      <section className="page-hero page-hero-events">
        <div className="page-hero-overlay"></div>
        <div className="page-hero-content">
          <h1 className="page-hero-title">Events &amp; Gatherings</h1>
          <p className="page-hero-subtitle">
            Life happens better together. Find out when we&apos;re meeting next.
          </p>
        </div>
      </section>

      {/* Calendar Section */}
      <section className="section events-calendar-section">
        <div className="container">
          <EventsClient initialEvents={initialEvents} />
        </div>
      </section>

      {/* CTA Section */}
      <section className="section cta-section events-cta">
        <div className="container container-narrow">
          <div className="cta-content">
            <h2>Join Us This Sunday</h2>
            <p>We&apos;d love to see you. Sundays at 10 AM.</p>
            <CTAButtons>
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=20041+S+Tamiami+Trail+%231+Estero+FL+33928"
                className="btn btn-primary"
              >
                <FontAwesomeIcon icon={faMapLocationDot} /> Get Directions
              </a>
              <Link href="/im-new" className="btn btn-outline-white">
                <FontAwesomeIcon icon={faCircleQuestion} /> First Time?
              </Link>
            </CTAButtons>
          </div>
        </div>
      </section>
    </div>
  );
}
