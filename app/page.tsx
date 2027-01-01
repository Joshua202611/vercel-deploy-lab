const greeting = process.env.NEXT_PUBLIC_GREETING || "Hello from Vercel";

export default function Home() {
  return (
    <main className="flex flex-1 items-center justify-center p-8">
      <h1 className="text-center text-4xl font-semibold tracking-tight">
        {greeting}
      </h1>
    </main>
  );
}
