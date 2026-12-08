import Link from "next/link";

export default function NotFound() {
  return (
    <section className="shell">
      <div className="frame border-t-0 px-4 py-16 md:px-8">
        <p className="display text-[30vw] md:text-[14rem]">404</p>
        <p className="heading mt-6 text-3xl md:text-5xl">This road leads nowhere.</p>
        <Link href="/" className="btn mt-8">
          Back home <span aria-hidden>→</span>
        </Link>
      </div>
    </section>
  );
}
