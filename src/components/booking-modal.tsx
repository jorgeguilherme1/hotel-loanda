"use client";

import { useEffect, useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import MenuItem from "@mui/material/MenuItem";
import TextField from "@mui/material/TextField";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Mail, MessageCircle, X } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { useBooking, type BookingIntent } from "@/lib/booking-context";
import { hotel, rooms } from "@/lib/content";
import { addDaysISO, formatISODate, formatPrice, todayISO } from "@/lib/utils";
import { useMounted } from "@/lib/use-mounted";

type FormState = {
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  room: string;
  name: string;
  email: string;
  phone: string;
  message: string;
};

type Errors = Partial<
  Record<"checkIn" | "checkOut" | "adults" | "name" | "email", string>
>;

export function BookingModal() {
  const { isOpen, intent, close } = useBooking();
  const mounted = useMounted();

  useEffect(() => {
    if (!isOpen) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = original;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, close]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[120] flex items-end justify-center sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div
            aria-hidden
            onClick={close}
            className="absolute inset-0 bg-ink/80 backdrop-blur-md"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-title"
            initial={{ y: 48, opacity: 0, scale: 0.985 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 24, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="glass-strong relative z-10 max-h-[94vh] w-full max-w-3xl overflow-y-auto sm:max-h-[90vh]"
          >
            <BookingPanel intent={intent} onClose={close} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

function BookingPanel({
  intent,
  onClose,
}: {
  intent: BookingIntent;
  onClose: () => void;
}) {
  const { t, lang } = useLang();

  const [form, setForm] = useState<FormState>(() => {
    const checkIn = intent?.checkIn ?? todayISO();
    const checkOut = intent?.checkOut ?? addDaysISO(checkIn, 2);
    return {
      checkIn,
      checkOut,
      adults: intent?.adults ?? 2,
      children: intent?.children ?? 0,
      room: intent?.roomSlug ?? "any",
      name: "",
      email: "",
      phone: "",
      message: "",
    };
  });
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  const start = new Date(`${form.checkIn}T00:00:00`).getTime();
  const end = new Date(`${form.checkOut}T00:00:00`).getTime();
  const nights =
    start && end && end > start ? Math.round((end - start) / 86_400_000) : 0;

  const selectedRoom = rooms.find((room) => room.slug === form.room) ?? null;
  const roomLabel = selectedRoom ? selectedRoom.name[lang] : t.booking.anyRoom;

  const summary = [
    { label: t.booking.checkIn, value: formatISODate(form.checkIn, lang) },
    { label: t.booking.checkOut, value: formatISODate(form.checkOut, lang) },
    { label: t.booking.nights, value: String(nights) },
    { label: t.booking.adults, value: String(form.adults) },
    { label: t.booking.children, value: String(form.children) },
    { label: t.booking.room, value: roomLabel },
    { label: t.booking.name, value: form.name },
    { label: t.booking.email, value: form.email },
    ...(form.phone ? [{ label: t.booking.phone, value: form.phone }] : []),
    ...(form.message
      ? [{ label: t.booking.message, value: form.message }]
      : []),
  ];

  const bodyText = `${t.booking.summary}:\n\n${summary
    .map((item) => `${item.label}: ${item.value}`)
    .join("\n")}`;

  const mailto = `mailto:${hotel.emails.booking}?subject=${encodeURIComponent(
    t.booking.emailSubject,
  )}&body=${encodeURIComponent(bodyText)}`;

  const whatsapp = `https://wa.me/${hotel.whatsapp}?text=${encodeURIComponent(
    `${t.booking.emailSubject}\n\n${bodyText}`,
  )}`;

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined } as Errors));
  }

  function validate(): boolean {
    const next: Errors = {};
    const today = todayISO();

    if (!form.checkIn) next.checkIn = t.validation.required;
    else if (form.checkIn < today) next.checkIn = t.validation.datePast;

    if (!form.checkOut) next.checkOut = t.validation.required;
    else if (form.checkIn && form.checkOut <= form.checkIn)
      next.checkOut = t.validation.dateOrder;

    if (form.adults < 1) next.adults = t.validation.guests;
    if (form.name.trim().length < 2) next.name = t.validation.name;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = t.validation.email;

    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  }

  return (
    <>
      <div className="flex items-start justify-between gap-6 border-b border-white/10 p-6 sm:p-8">
        <div>
          <span className="eyebrow">{hotel.name}</span>
          <h2
            id="booking-title"
            className="mt-3 font-display text-3xl leading-tight text-ivory sm:text-4xl"
          >
            {submitted ? t.booking.successTitle : t.booking.title}
          </h2>
          {!submitted && (
            <p className="mt-2 max-w-md text-sm text-muted">
              {t.booking.subtitle}
            </p>
          )}
        </div>
        <IconButton
          type="button"
          onClick={onClose}
          aria-label={t.aria.closeBooking}
          className="shrink-0"
          size="small"
        >
          <X className="size-5" />
        </IconButton>
      </div>

      {submitted ? (
        <div className="p-6 sm:p-8">
          <div className="flex items-center gap-3 text-champagne">
            <span className="flex size-9 items-center justify-center rounded-full border border-champagne/40">
              <Check className="size-4" />
            </span>
            <span className="eyebrow">{t.booking.successTitle}</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-sand">
            {t.booking.successText}
          </p>

          <dl className="mt-6 divide-y divide-white/10 border-y border-white/10">
            {summary.map((item) => (
              <div
                key={item.label}
                className="flex items-baseline justify-between gap-6 py-2.5 text-sm"
              >
                <dt className="text-muted">{item.label}</dt>
                <dd className="text-right text-ivory">{item.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Button
              href={mailto}
              variant="contained"
              startIcon={<Mail className="size-4" />}
              className="flex-1"
            >
              {t.booking.openEmail}
            </Button>
            <Button
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              variant="outlined"
              startIcon={<MessageCircle className="size-4" />}
              className="flex-1"
            >
              {t.booking.sendWhatsapp}
            </Button>
          </div>

          <Button
            type="button"
            variant="text"
            size="small"
            onClick={() => setSubmitted(false)}
            className="mt-5"
          >
            {t.booking.back}
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="p-6 sm:p-8" noValidate>
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField
              id="booking-checkin"
              type="date"
              label={t.booking.checkIn}
              value={form.checkIn}
              fullWidth
              error={Boolean(errors.checkIn)}
              helperText={errors.checkIn}
              onChange={(event) => {
                const value = event.target.value;
                update("checkIn", value);
                if (value && form.checkOut && form.checkOut <= value) {
                  update("checkOut", addDaysISO(value, 1));
                }
              }}
              slotProps={{
                inputLabel: { shrink: true },
                htmlInput: { min: todayISO() },
              }}
            />
            <TextField
              id="booking-checkout"
              type="date"
              label={t.booking.checkOut}
              value={form.checkOut}
              fullWidth
              error={Boolean(errors.checkOut)}
              helperText={errors.checkOut}
              onChange={(event) => update("checkOut", event.target.value)}
              slotProps={{
                inputLabel: { shrink: true },
                htmlInput: {
                  min: form.checkIn ? addDaysISO(form.checkIn, 1) : todayISO(),
                },
              }}
            />
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <TextField
              id="booking-adults"
              select
              label={t.booking.adults}
              value={form.adults}
              fullWidth
              error={Boolean(errors.adults)}
              helperText={errors.adults}
              onChange={(event) =>
                update("adults", Number(event.target.value))
              }
            >
              {[1, 2, 3, 4].map((value) => (
                <MenuItem key={value} value={value}>
                  {value}
                </MenuItem>
              ))}
            </TextField>
            <TextField
              id="booking-children"
              select
              label={t.booking.children}
              value={form.children}
              fullWidth
              onChange={(event) =>
                update("children", Number(event.target.value))
              }
            >
              {[0, 1, 2, 3].map((value) => (
                <MenuItem key={value} value={value}>
                  {value}
                </MenuItem>
              ))}
            </TextField>
          </div>

          <div className="mt-4">
            <TextField
              id="booking-room"
              select
              label={t.booking.room}
              value={form.room}
              fullWidth
              onChange={(event) => update("room", event.target.value)}
            >
              <MenuItem value="any">{t.booking.anyRoom}</MenuItem>
              {rooms.map((room) => (
                <MenuItem key={room.slug} value={room.slug}>
                  {room.name[lang]} — {formatPrice(room.price, lang)}
                </MenuItem>
              ))}
            </TextField>
            {selectedRoom && (
              <p className="mt-1.5 text-xs text-champagne/90">
                {formatPrice(selectedRoom.price, lang)} · {t.rooms.rateNote}
              </p>
            )}
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <TextField
              id="booking-name"
              label={t.booking.name}
              autoComplete="name"
              value={form.name}
              placeholder={t.booking.namePlaceholder}
              fullWidth
              error={Boolean(errors.name)}
              helperText={errors.name}
              onChange={(event) => update("name", event.target.value)}
            />
            <TextField
              id="booking-email"
              type="email"
              label={t.booking.email}
              autoComplete="email"
              value={form.email}
              placeholder={t.booking.emailPlaceholder}
              fullWidth
              error={Boolean(errors.email)}
              helperText={errors.email}
              onChange={(event) => update("email", event.target.value)}
            />
          </div>

          <div className="mt-4">
            <TextField
              id="booking-phone"
              type="tel"
              label={t.booking.phone}
              autoComplete="tel"
              value={form.phone}
              placeholder={t.booking.phonePlaceholder}
              fullWidth
              onChange={(event) => update("phone", event.target.value)}
            />
          </div>

          <div className="mt-4">
            <TextField
              id="booking-message"
              label={t.booking.message}
              multiline
              rows={3}
              value={form.message}
              placeholder={t.booking.messagePlaceholder}
              fullWidth
              onChange={(event) => update("message", event.target.value)}
            />
          </div>

          {nights > 0 && (
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border border-champagne/20 bg-champagne/[0.06] px-4 py-3">
              <span className="text-sm text-sand">
                {nights} {nights === 1 ? t.common.night : t.common.nights}
                {selectedRoom && (
                  <>
                    {" · "}
                    {formatPrice(selectedRoom.price, lang)}
                    <span className="text-muted"> {t.common.perNight}</span>
                  </>
                )}
              </span>
              <span className="text-[0.65rem] uppercase tracking-[0.2em] text-champagne">
                {roomLabel}
              </span>
            </div>
          )}

          <Button
            type="submit"
            variant="contained"
            fullWidth
            endIcon={<ArrowRight className="size-4" />}
            className="mt-6"
          >
            {t.booking.submit}
          </Button>

          <p className="mt-4 text-xs leading-relaxed text-muted">
            {t.booking.disclaimer}
          </p>
        </form>
      )}
    </>
  );
}
