import { Shell } from "../../../../components/Shell";
import { EventForm } from "../../../../components/EventForm";

export default function EditEventPage({ params }: { params: { id: string } }) {
  return (
    <Shell>
      <h2 className="mb-6 text-4xl font-black">Edit Event</h2>
      <EventForm id={params.id} />
    </Shell>
  );
}

