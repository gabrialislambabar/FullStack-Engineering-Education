

export default function ReadingArticle() {
  return (
    <main className="min-h-screen bg-[#F8F6EE] text-[#123C2A]">

      {/* Navbar */}
      <nav className="flex justify-between px-8 py-6">
        <h1 className="text-2xl font-black">BOOKISH.</h1>

        <a href="/blog" className="text-sm font-medium">
          ← Back to Journal
        </a>
      </nav>

      {/* Article Header */}
      <header className="mx-auto max-w-3xl px-6 py-20">

        <p className="mb-5 text-sm uppercase tracking-widest text-[#899D26]">
          Reading · 5 min read
        </p>

        <h1 className="text-4xl font-black leading-tight md:text-6xl">
          Why Reading Books Still Matters in a Digital World
        </h1>

        <p className="mt-8 text-lg leading-8 text-gray-600">
          In a world filled with notifications, short videos,
          and endless scrolling, reading books remains one
          of the most valuable activities we can practice.
        </p>

        <p className="mt-6 text-sm text-gray-500">
          Published December 2026 · By Bookish Editorial
        </p>

      </header>

      {/* Article Content */}
      <article className="mx-auto max-w-3xl px-6 pb-24">

        <div className="mb-12 rounded-2xl bg-[#123C2A] p-12 text-center text-[#D5ED35]">
          <p className="text-2xl font-bold">
            "A reader lives a thousand lives before he dies."
          </p>
        </div>

        <h2 className="mb-5 text-3xl font-bold">
          Reading Develops Deeper Thinking
        </h2>

        <p className="mb-8 text-lg leading-8 text-gray-600">
          Reading requires patience and concentration.
          Unlike short-form digital content, books encourage
          us to follow complex ideas, understand different
          perspectives, and think critically about information.
        </p>

        <h2 className="mb-5 text-3xl font-bold">
          Books Expand Your Perspective
        </h2>

        <p className="mb-8 text-lg leading-8 text-gray-600">
          Every book introduces us to different experiences,
          cultures, and ways of thinking. Through reading,
          we can explore ideas and experiences far beyond
          our immediate surroundings.
        </p>

        <h2 className="mb-5 text-3xl font-bold">
          Make Reading Part of Your Life
        </h2>

        <p className="text-lg leading-8 text-gray-600">
          You do not need to read hundreds of pages every day.
          Start with a few pages, find subjects that interest
          you, and gradually make reading a regular part
          of your daily routine.
        </p>

      </article>

      {/* Footer */}
      <footer className="bg-[#123C2A] px-8 py-10 text-center text-white">
        BOOKISH.
      </footer>

    </main>
  );
}
