import Link from "next/link";

export default function NotFound() {
  return (
    <div className="grid min-h-screen place-items-center px-6 text-center">
      <div>
        <p className="kicker">404</p>
        <h1 className="display mt-4 text-5xl text-paper">That page is not in the studio.</h1>
        <Link href="/" className="mt-6 inline-block text-sm uppercase tracking-[0.18em] text-ice">
          Return home
        </Link>
      </div>
    </div>
  );
}
