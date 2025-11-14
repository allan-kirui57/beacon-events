import EventCard from "@/components/EventCard";
import Explorebtn from "@/components/Explorebtn";
import { time } from "console";
import { events } from "@/lib/constants";

export default function Home() {
  return (
    <section >
      <h1 className="text-center">Welcome to Beacon Events</h1>
      <p className="text-center mt-5">Your go-to platform for discovering and managing events with ease. Join us to explore a world of exciting happenings around you!</p>

      {/* <Explorebtn /> */}

      <div className="mt-20 space-y-7">
        <h3>Featured Events</h3>

        <ul className="events">
          {events.map((event) => (
            <li key={event.title}>
              <EventCard {...event} />
            </li>
          ))}
        </ul>

      </div>
    </section>
  );
}
