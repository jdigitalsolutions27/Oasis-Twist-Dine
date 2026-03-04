"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const reservationSchema = z.object({
  name: z.string().min(2, "Please enter your name."),
  phone: z.string().min(7, "Please enter a valid phone number."),
  email: z.string().email("Please enter a valid email."),
  date: z.string().min(1, "Select a date."),
  time: z.string().min(1, "Select a time."),
  guests: z.coerce.number().min(1).max(20),
  specialRequests: z.string().optional()
});

const inquirySchema = z.object({
  name: z.string().min(2, "Please enter your name."),
  phone: z.string().min(7, "Please enter a valid phone number."),
  email: z.string().email("Please enter a valid email."),
  date: z.string().optional(),
  time: z.string().optional(),
  guests: z.coerce.number().min(1).max(80),
  specialRequests: z.string().min(10, "Tell us a bit more about your event.")
});

type ReservationValues = z.infer<typeof reservationSchema>;
type InquiryValues = z.infer<typeof inquirySchema>;

type ReservationFormProps = {
  mode?: "reservation" | "inquiry";
};

export function ReservationForm({
  mode = "reservation"
}: ReservationFormProps) {
  const schema = mode === "reservation" ? reservationSchema : inquirySchema;
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<ReservationValues | InquiryValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      date: "",
      time: "",
      guests: 2,
      specialRequests: ""
    }
  });

  const onSubmit = async (values: ReservationValues | InquiryValues) => {
    setIsSubmitting(true);
    setMessage("");

    const endpoint =
      mode === "reservation" ? "/api/reservations" : "/api/inquiries";

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values)
      });

      const data = (await response.json()) as { message?: string };
      setMessage(
        data.message ??
          (mode === "reservation"
            ? "Reservation request sent."
            : "Inquiry sent successfully.")
      );
      reset();
    } catch {
      setMessage("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-md sm:p-8"
    >
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <Label htmlFor="name">Guest Name</Label>
          <Input id="name" {...register("name")} />
          {errors.name ? (
            <p className="mt-2 text-sm text-[#f2b5a5]">{errors.name.message}</p>
          ) : null}
        </div>
        <div>
          <Label htmlFor="phone">Phone</Label>
          <Input id="phone" {...register("phone")} />
          {errors.phone ? (
            <p className="mt-2 text-sm text-[#f2b5a5]">{errors.phone.message}</p>
          ) : null}
        </div>
        <div>
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" {...register("email")} />
          {errors.email ? (
            <p className="mt-2 text-sm text-[#f2b5a5]">{errors.email.message}</p>
          ) : null}
        </div>
        <div>
          <Label htmlFor="guests">Guests</Label>
          <Input
            id="guests"
            type="number"
            min={1}
            max={mode === "reservation" ? 20 : 80}
            {...register("guests", { valueAsNumber: true })}
          />
          {errors.guests ? (
            <p className="mt-2 text-sm text-[#f2b5a5]">
              {errors.guests.message?.toString()}
            </p>
          ) : null}
        </div>
        <div>
          <Label htmlFor="date">
            {mode === "reservation" ? "Reservation Date" : "Preferred Date"}
          </Label>
          <Input id="date" type="date" {...register("date")} />
          {errors.date ? (
            <p className="mt-2 text-sm text-[#f2b5a5]">{errors.date.message}</p>
          ) : null}
        </div>
        <div>
          <Label htmlFor="time">
            {mode === "reservation" ? "Time" : "Preferred Time"}
          </Label>
          <Input id="time" type="time" {...register("time")} />
          {errors.time ? (
            <p className="mt-2 text-sm text-[#f2b5a5]">{errors.time.message}</p>
          ) : null}
        </div>
      </div>
      <div className="mt-5">
        <Label htmlFor="specialRequests">
          {mode === "reservation" ? "Special Requests" : "Event Details"}
        </Label>
        <Textarea id="specialRequests" {...register("specialRequests")} />
        {errors.specialRequests ? (
          <p className="mt-2 text-sm text-[#f2b5a5]">
            {errors.specialRequests.message}
          </p>
        ) : null}
      </div>
      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm leading-7 text-muted">
          {mode === "reservation"
            ? "Reservations are confirmed by our host team shortly after submission."
            : "Private dining inquiries are reviewed within one business day."}
        </p>
        <Button size="lg" type="submit" disabled={isSubmitting}>
          {isSubmitting
            ? "Sending..."
            : mode === "reservation"
              ? "Reserve Now"
              : "Send Inquiry"}
        </Button>
      </div>
      {message ? <p className="mt-5 text-sm text-accent-soft">{message}</p> : null}
    </form>
  );
}
