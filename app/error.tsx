"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="grid min-h-screen place-items-center px-6 text-center">
      <div>
        <p className="kicker">Studio interruption</p>
        <h1 className="display mt-4 text-4xl text-paper">This view could not finish loading.</h1>
        <button type="button" onClick={reset} className="mt-6 rounded-full bg-paper px-5 py-3 text-sm text-ink">
          Try again
        </button>
      </div>
    </div>
  );
}
