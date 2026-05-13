import { Shell } from "../../../components/Shell";
import { EventForm } from "../../../components/EventForm";

export default function CreateEventPage() {
  return (
    <Shell>
      <h2 className="mb-6 text-4xl font-black">Create Event</h2>
      <EventForm />
    </Shell>
  );
}

