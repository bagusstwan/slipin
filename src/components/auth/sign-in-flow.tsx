"use client";

import { AlertCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { StepTransition } from "@/components/motion";
import { Button, Field, Input, useToast } from "@/components/ui";
import {
  KODE_OTP_PROTOTYPE,
  maskPonsel,
  normalisasiPonsel,
  tujuanSetelahMasuk,
  validasiPonsel,
  type PeranMasuk,
} from "@/lib/auth";
import { OtpInput } from "./otp-input";
import { RoleFieldset } from "./role-fieldset";

// Simulasi alur masuk prototype: tidak mengirim SMS sungguhan dan tidak menyimpan sesi.
const EMPTY_OTP = ["", "", "", "", "", ""] as const;

export function SignInFlow() {
  const router = useRouter();
  const { showToast } = useToast();

  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [phone, setPhone] = useState("");
  const [phoneError, setPhoneError] = useState<string | null>(null);
  const [role, setRole] = useState<PeranMasuk>("pekerja");
  const [sending, setSending] = useState(false);

  const [otpDigits, setOtpDigits] = useState<string[]>([...EMPTY_OTP]);
  const [otpError, setOtpError] = useState<string | null>(null);
  const [countdown, setCountdown] = useState(30);
  const [otpFocusTrigger, setOtpFocusTrigger] = useState(0);

  const phoneInputRef = useRef<HTMLInputElement>(null);
  const returnToPhoneRef = useRef(false);
  const sendTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const otpErrorId = useId();
  const otpHintId = useId();

  useEffect(() => {
    return () => {
      if (sendTimerRef.current) {
        clearTimeout(sendTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (step === "phone" && returnToPhoneRef.current) {
      returnToPhoneRef.current = false;
      phoneInputRef.current?.focus();
    }
  }, [step]);

  useEffect(() => {
    if (step !== "otp" || countdown <= 0) {
      return;
    }
    const interval = setInterval(() => {
      setCountdown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [step, countdown]);

  function handlePhoneSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) {
      return;
    }

    const validationError = validasiPonsel(phone);
    if (validationError) {
      setPhoneError(validationError);
      phoneInputRef.current?.focus();
      return;
    }

    const normalized = normalisasiPonsel(phone);
    setPhone(normalized);
    setPhoneError(null);
    setSending(true);

    sendTimerRef.current = setTimeout(() => {
      setSending(false);
      setOtpDigits([...EMPTY_OTP]);
      setOtpError(null);
      setCountdown(30);
      setStep("otp");
      setOtpFocusTrigger((n) => n + 1);
    }, 800);
  }

  function handleVerifyOtp(code: string) {
    if (code === KODE_OTP_PROTOTYPE) {
      setOtpError(null);
      showToast({
        variant: "success",
        title: "Berhasil masuk",
        description: "Membuka halaman sesuai peran yang dipilih.",
      });
      router.push(tujuanSetelahMasuk(role));
      return;
    }

    setOtpError("Kode tidak cocok. Periksa lagi atau kirim ulang.");
    setOtpDigits([...EMPTY_OTP]);
    setOtpFocusTrigger((n) => n + 1);
  }

  function handleResend() {
    if (countdown > 0) {
      return;
    }
    setCountdown(30);
    setOtpDigits([...EMPTY_OTP]);
    setOtpError(null);
    setOtpFocusTrigger((n) => n + 1);
    showToast({
      variant: "neutral",
      title: "Kode baru dikirim",
      description: `Gunakan kode prototype: ${KODE_OTP_PROTOTYPE}`,
    });
  }

  function handleChangePhone() {
    returnToPhoneRef.current = true;
    setOtpError(null);
    setOtpDigits([...EMPTY_OTP]);
    setStep("phone");
  }

  return (
    <div>
      {step === "phone" ? (
        <StepTransition key="phone">
          <form onSubmit={handlePhoneSubmit} noValidate className="space-y-6">
            <div className="space-y-2">
              <span
                aria-hidden="true"
                className="bg-accent inline-block h-px w-8"
              />
              <h1 className="tracking-heading text-ink font-serif text-3xl font-medium sm:text-4xl">
                Masuk atau daftar dengan nomor ponsel
              </h1>
              <p className="text-ink-2 text-sm leading-relaxed">
                Masukkan nomor ponsel aktif untuk mencoba alur prototype Slipin.
              </p>
            </div>

            <Field
              label="Nomor ponsel"
              error={phoneError ?? undefined}
              hint="Menerima awalan 08, 8, +62, atau 62 (contoh: 081234564821)."
            >
              <Input
                ref={phoneInputRef}
                type="tel"
                inputMode="tel"
                autoComplete="tel-national"
                prefix="+62"
                placeholder="81234564821"
                value={phone}
                onChange={(event) => {
                  setPhone(event.target.value);
                  if (phoneError) {
                    setPhoneError(null);
                  }
                }}
              />
            </Field>

            <RoleFieldset value={role} onChange={setRole} />

            <Button
              type="submit"
              variant="primary"
              size="lg"
              loading={sending}
              className="w-full"
            >
              Kirim kode
            </Button>
          </form>
        </StepTransition>
      ) : (
        <StepTransition key="otp">
          <div className="space-y-6">
            <div className="space-y-2">
              <span
                aria-hidden="true"
                className="bg-accent inline-block h-px w-8"
              />
              <h1 className="tracking-heading text-ink font-serif text-3xl font-medium sm:text-4xl">
                Masukkan kode verifikasi
              </h1>
              <p className="text-ink-2 text-sm">
                Kode dikirim ke{" "}
                <span className="text-ink font-mono font-medium">
                  {maskPonsel(phone)}
                </span>
                .{" "}
                <button
                  type="button"
                  onClick={handleChangePhone}
                  className="text-primary hover:text-accent-ink inline-flex min-h-11 items-center font-medium underline underline-offset-4 lg:min-h-0"
                >
                  Ubah nomor
                </button>
              </p>
            </div>

            <div className="space-y-3">
              <OtpInput
                digits={otpDigits}
                onChange={(nextDigits) => {
                  setOtpDigits(nextDigits);
                  if (otpError && nextDigits.some(Boolean)) {
                    setOtpError(null);
                  }
                }}
                onComplete={handleVerifyOtp}
                error={Boolean(otpError)}
                describedBy={
                  otpError ? `${otpErrorId} ${otpHintId}` : otpHintId
                }
                focusTrigger={otpFocusTrigger}
              />

              <p id={otpHintId} className="text-ink-2 font-mono text-xs">
                Kode prototype: {KODE_OTP_PROTOTYPE}
              </p>

              {otpError ? (
                <p
                  id={otpErrorId}
                  role="alert"
                  className="text-danger flex items-start gap-1.5 text-xs font-medium"
                >
                  <AlertCircle
                    aria-hidden="true"
                    size={16}
                    strokeWidth={1.5}
                    className="mt-0.5 shrink-0"
                  />
                  <span>{otpError}</span>
                </p>
              ) : null}
            </div>

            <div className="border-border flex flex-wrap items-center justify-between gap-3 border-t pt-4">
              <button
                type="button"
                disabled={countdown > 0}
                onClick={handleResend}
                data-test="resend-otp"
                className="text-ink-2 hover:text-ink disabled:text-ink-3 duration-fast ease-standard inline-flex min-h-11 items-center text-sm font-medium underline underline-offset-4 transition-colors disabled:cursor-not-allowed disabled:no-underline"
              >
                {countdown > 0
                  ? `Kirim ulang kode dalam ${countdown} detik`
                  : "Kirim ulang kode"}
              </button>
            </div>
          </div>
        </StepTransition>
      )}
    </div>
  );
}
