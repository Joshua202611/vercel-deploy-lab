import { Today } from "./today";

const greeting = process.env.NEXT_PUBLIC_GREETING || "Hello from Vercel";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 p-8">
      <h1 className="text-center text-4xl font-semibold tracking-tight">
        {greeting}
      </h1>
      <p className="text-center text-xl">
        Built during the Building with AI agents course.
      </p>
      <Today />
    </main>
  );
}
