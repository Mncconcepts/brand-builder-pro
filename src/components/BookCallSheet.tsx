import {
  useState,
  type FormEvent,
  type ReactElement,
  type ReactNode,
} from "react";
import { addDays, format, startOfDay } from "date-fns";
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Clock,
  Globe,
  X,
} from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { z } from "zod";
import { useForm as useFormspree } from "@formspree/react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";

const TIME_ZONE = "West Africa Time (GMT+1)";
const TIME_SLOTS = [
  "09:00",
  "09:30",
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "13:00",
  "13:30",
  "14:00",
  "14:30",
  "15:00",
  "15:30",
  "16:00",
  "16:30",
  "17:00",
  "17:30",
  "18:00",
  "18:30",
  "19:00",
];

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your full name"),
  email: z.string().trim().email("Please enter a valid email address"),
  notes: z.string().trim().max(1000, "Please keep this under 1,000 characters"),
});

type Fields = z.infer<typeof schema>;

function BookingFlow({ onClose }: { onClose: () => void }) {
  const [state, submit] = useFormspree("xqewyonl");
  const [step, setStep] = useState<1 | 2>(1);
  const [date, setDate] = useState<Date>();
  const [time, setTime] = useState("");
  const [fields, setFields] = useState({ name: "", email: "", notes: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>(
    {},
  );
  const [attempted, setAttempted] = useState(false);

  const slot =
    date && time ? `${format(date, "EEEE, d MMMM yyyy")} at ${time}` : "";

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const result = schema.safeParse(fields);
    if (!result.success) {
      const f = result.error.flatten().fieldErrors;
      setErrors({
        name: f.name?.[0],
        email: f.email?.[0],
        notes: f.notes?.[0],
      });
      return;
    }
    setErrors({});
    await submit({
      name: result.data.name,
      email: result.data.email,
      date: format(date!, "PPP"),
      time: `${time} ${TIME_ZONE}`,
      notes: result.data.notes || "N/A",
    });
    setAttempted(true);
  };

  const field = (
    key: keyof Fields,
    label: string,
    control: (props: object) => ReactNode,
  ) => (
    <div className="space-y-2">
      <Label htmlFor={key}>{label}</Label>
      {control({
        id: key,
        value: fields[key],
        onChange: (e: { target: { value: string } }) =>
          setFields((f) => ({ ...f, [key]: e.target.value })),
        "aria-invalid": !!errors[key],
        className: "rounded-xl",
      })}
      {errors[key] && (
        <p role="alert" className="text-sm text-destructive">
          {errors[key]}
        </p>
      )}
    </div>
  );

  if (state.succeeded) {
    return (
      <div className="p-10 text-center md:col-span-2">
        <CheckCircle2 className="mx-auto h-12 w-12" strokeWidth={1.5} />
        <h3 className="mt-5 font-display text-2xl font-black">
          Request received
        </h3>
        <p className="mx-auto mt-3 max-w-sm text-muted-foreground">
          You asked for {slot} ({TIME_ZONE}). We will email {fields.email} to
          confirm.
        </p>
        <Button
          onClick={onClose}
          className="mt-7 h-11 rounded-xl bg-foreground px-10 text-background hover:bg-foreground/90"
        >
          Done
        </Button>
      </div>
    );
  }

  const primary =
    "h-11 w-full rounded-xl bg-foreground text-background hover:bg-foreground/90";

  return (
    <div className="p-6 sm:p-8">
      <p className="text-sm font-medium text-muted-foreground">
        Step {step} of 2
      </p>
      <h3 className="mt-1 mb-5 font-display text-xl font-bold">
        {step === 1 ? "Choose a date and time" : "Your details"}
      </h3>

      {step === 1 ? (
        <div className="space-y-5">
          <div className="flex justify-center rounded-2xl border border-border">
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              disabled={(d) =>
                d < addDays(startOfDay(new Date()), 1) ||
                d.getDay() === 0 ||
                d.getDay() === 6
              }
            />
          </div>
          <div
            role="group"
            aria-label="Available times"
            className="grid grid-cols-4 gap-2"
          >
            {TIME_SLOTS.map((t) => (
              <button
                key={t}
                type="button"
                aria-pressed={time === t}
                onClick={() => setTime(t)}
                className={cn(
                  "rounded-lg border py-2 text-sm font-medium transition-colors",
                  time === t
                    ? "border-foreground bg-foreground text-background"
                    : "border-border hover:border-foreground",
                )}
              >
                {t}
              </button>
            ))}
          </div>
          <Button
            type="button"
            disabled={!slot}
            onClick={() => setStep(2)}
            className={primary}
          >
            Continue
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <button
            type="button"
            onClick={() => setStep(1)}
            className="flex w-full items-center gap-3 rounded-xl bg-secondary p-4 text-left text-sm font-medium"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" />
            <span>
              {slot}
              <span className="block text-muted-foreground">
                Change date or time
              </span>
            </span>
          </button>
          {field("name", "Full name", (p) => (
            <Input {...p} autoComplete="name" />
          ))}
          {field("email", "Email address", (p) => (
            <Input {...p} type="email" autoComplete="email" />
          ))}
          {field("notes", "What would you like to discuss? (optional)", (p) => (
            <Textarea
              {...p}
              rows={4}
              placeholder="Your project, goals and any deadline"
            />
          ))}
          {attempted && !state.submitting && (
            <p role="alert" className="text-sm text-destructive">
              We could not send your request. Please check your details and try
              again.
            </p>
          )}
          <Button type="submit" disabled={state.submitting} className={primary}>
            {state.submitting ? "Sending…" : "Request this time"}
          </Button>
        </form>
      )}
    </div>
  );
}

const BookCallSheet = ({ trigger }: { trigger: ReactNode }) => {
  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger as ReactElement}</DialogTrigger>
      {/* [&>button]:hidden removes the default, invisible close button */}
      <DialogContent className="block w-[calc(100%-1.5rem)] gap-0 overflow-hidden rounded-3xl p-0 text-foreground sm:max-w-3xl [&>button]:hidden">
        <div className="relative">
          <DialogClose
            aria-label="Close booking"
            className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background text-foreground shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <X className="h-5 w-5" />
          </DialogClose>

          <div className="grid max-h-[90dvh] overflow-y-auto md:grid-cols-[0.8fr_1.2fr]">
            <aside className="bg-foreground p-6 text-background sm:p-8">
              <DialogTitle className="pr-12 font-display text-2xl font-black">
                Book a strategy call
              </DialogTitle>
              <DialogDescription className="mt-3 leading-5 text-background/70">
                Talk with mncconcepts about your project, goals and next steps.
              </DialogDescription>
              <ul className="mt-6 space-y-3 text-sm">
                <li className="flex gap-3">
                  <CalendarDays className="h-4 w-4" />
                  Monday to Friday
                </li>
                <li className="flex gap-3">
                  <Clock className="h-4 w-4" />
                  09:00 to 19:00
                </li>
                <li className="flex gap-3">
                  <Globe className="h-4 w-4" />
                  {TIME_ZONE}
                </li>
              </ul>
            </aside>
            <BookingFlow onClose={() => setOpen(false)} />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default BookCallSheet;
