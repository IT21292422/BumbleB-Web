import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CalendarDays, Clock3, Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "Schedule a Call",
  description: "Schedule a 30-minute introductory call with RovaForge (Private) Limited.",
  alternates: { canonical: "/schedule" },
};

export default function SchedulePage() {
  const bookingUrl = process.env.NEXT_PUBLIC_GOOGLE_BOOKING_URL;
  return (
    <main className="schedule-page">
      <header className="schedule-top"><Link href="/" className="schedule-back"><ArrowLeft size={16}/> ROVAFORGE</Link><span>MEETING REQUEST / 001</span></header>
      <section className="schedule-shell">
        <div className="schedule-copy">
          <div className="kicker"><span className="kicker-mark"/> ROVAFORGE / SCHEDULE</div>
          <h1>LET&apos;S TALK<br/><em>POSSIBILITIES.</em></h1>
          <p>Book a 30-minute introductory conversation with RovaForge. Tell us what you are planning, the challenge you are solving or the system you want to build.</p>
          <div className="schedule-facts"><span><Clock3 size={17}/> 30 minutes</span><span><CalendarDays size={17}/> Google Calendar</span></div>
          <div className="schedule-note"><strong>WHAT WE CAN DISCUSS</strong><p>Enterprise applications · Software development · AI &amp; IoT · Embedded systems · Robotics · Engineering partnerships</p></div>
        </div>
        <div className="schedule-card">
          <div className="schedule-card-head"><CalendarDays size={22}/><div><strong>30-minute introduction</strong><span>RovaForge (Private) Limited</span></div></div>
          {bookingUrl ? (
            <div className="schedule-active"><p>Choose an available time using our Google Calendar booking page.</p><a className="button" href={bookingUrl} target="_blank" rel="noopener noreferrer">View available times <ArrowUpRight size={17}/></a><small>Google Calendar will show the available dates and times in your local timezone.</small></div>
          ) : (
            <div className="schedule-pending"><span className="schedule-status">BOOKING CALENDAR SETUP REQUIRED</span><h2>Online scheduling is coming soon.</h2><p>RovaForge&apos;s 30-minute meeting format is ready. The Google Calendar appointment schedule link still needs to be connected.</p><a className="button" href="https://calendar.google.com/calendar/u/0/appointments/schedules" target="_blank" rel="noopener noreferrer">Open Google appointment schedules <ArrowUpRight size={17}/></a><a className="schedule-email" href="mailto:rovaforge@gmail.com?subject=Request%20a%2030-minute%20RovaForge%20call"><Mail size={16}/> Request a call by email</a></div>
          )}
          <div className="schedule-card-foot">ROVAFORGE · ENGINEERING WHAT COMES NEXT</div>
        </div>
      </section>
      <footer className="schedule-footer"><span>© {new Date().getFullYear()} RovaForge (Private) Limited</span><Link href="/contact/">CONTACT</Link></footer>
    </main>
  );
}
