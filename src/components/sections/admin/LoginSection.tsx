import Image from "next/image";
import { LoginForm } from "./LoginForm";

export function LoginSection() {
  return (
    <section className="relative grid min-h-svh place-items-center overflow-hidden bg-neutral-900 px-4 py-10">
      {/* Latar belakang */}
      <Image
        src="/images/wallpaper-admin.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div aria-hidden className="absolute inset-0 bg-black/30" />

      {/* Kartu kaca */}
      <div className="relative z-10 grid w-full max-w-4xl animate-fade-up overflow-hidden rounded-2xl border border-white/20 bg-white/10 shadow-2xl backdrop-blur-xl motion-reduce:animate-none md:grid-cols-2">
        <div className="flex items-center justify-center p-8 md:p-14">
          <LoginForm />
        </div>

        {/* Panel gambar kanan: hanya tampil di layar medium ke atas */}
        <div className="relative hidden min-h-96 animate-slide-from-right [--slide-x:60px] [animation-delay:300ms] motion-reduce:animate-none md:block">
          <Image
            src="/images/person2.png"
            alt=""
            fill
            sizes="(min-width: 768px) 40vw, 0px"
            className="object-cover"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-linear-to-r from-black/40 to-transparent"
          />
        </div>
      </div>
    </section>
  );
}