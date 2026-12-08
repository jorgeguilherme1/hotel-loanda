"use client";

import { useState, type FormEvent } from "react";
import Button from "@mui/material/Button";
import InputAdornment from "@mui/material/InputAdornment";
import MenuItem from "@mui/material/MenuItem";
import TextField from "@mui/material/TextField";
import { Search, Users } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { useBooking } from "@/lib/booking-context";
import { addDaysISO, todayISO } from "@/lib/utils";
import { useMounted } from "@/lib/use-mounted";

export function BookingWidget() {
  const mounted = useMounted();
  if (!mounted) return <WidgetSkeleton />;
  return <BookingWidgetForm />;
}

function WidgetSkeleton() {
  return (
    <div className="glass-soft grid gap-4 rounded-sm p-4 sm:grid-cols-2 sm:p-5 lg:grid-cols-[1fr_1fr_0.7fr_auto] lg:items-end">
      {[0, 1, 2].map((item) => (
        <div key={item}>
          <div className="mb-2 h-2.5 w-16 bg-white/10" />
          <div className="h-14 w-full bg-white/[0.05]" />
        </div>
      ))}
      <div className="h-14 w-full bg-champagne/20 lg:w-44" />
    </div>
  );
}

function BookingWidgetForm() {
  const { t } = useLang();
  const { open } = useBooking();

  const today = todayISO();
  const [checkIn, setCheckIn] = useState(today);
  const [checkOut, setCheckOut] = useState(addDaysISO(today, 2));
  const [guests, setGuests] = useState(2);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const start = checkIn || today;
    const end = checkOut && checkOut > start ? checkOut : addDaysISO(start, 2);
    open({ checkIn: start, checkOut: end, adults: guests });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="glass-soft grid gap-4 rounded-sm p-4 sm:grid-cols-2 sm:p-5 lg:grid-cols-[1fr_1fr_0.7fr_auto] lg:items-end"
    >
      <TextField
        id="hero-checkin"
        type="date"
        label={t.hero.checkIn}
        value={checkIn}
        fullWidth
        onChange={(event) => {
          const value = event.target.value;
          setCheckIn(value);
          if (value && checkOut && checkOut <= value) {
            setCheckOut(addDaysISO(value, 1));
          }
        }}
        slotProps={{
          inputLabel: { shrink: true },
          htmlInput: { min: today, style: { colorScheme: "dark" } },
        }}
      />

      <TextField
        id="hero-checkout"
        type="date"
        label={t.hero.checkOut}
        value={checkOut}
        fullWidth
        onChange={(event) => setCheckOut(event.target.value)}
        slotProps={{
          inputLabel: { shrink: true },
          htmlInput: {
            min: checkIn ? addDaysISO(checkIn, 1) : today,
            style: { colorScheme: "dark" },
          },
        }}
      />

      <TextField
        id="hero-guests"
        select
        label={t.hero.guestsLabel}
        value={guests}
        fullWidth
        onChange={(event) => setGuests(Number(event.target.value))}
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <Users className="size-4 text-champagne/70" />
              </InputAdornment>
            ),
          },
        }}
      >
        {[1, 2, 3, 4].map((value) => (
          <MenuItem key={value} value={value}>
            {value}
          </MenuItem>
        ))}
      </TextField>

      <Button
        type="submit"
        variant="contained"
        startIcon={<Search className="size-4" />}
        className="w-full whitespace-nowrap lg:w-auto"
        sx={{ minHeight: 56 }}
      >
        {t.hero.availability}
      </Button>
    </form>
  );
}
