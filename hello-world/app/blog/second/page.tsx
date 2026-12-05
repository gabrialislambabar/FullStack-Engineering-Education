
export default function ReadingHabitArticle() {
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
          Habits · 4 min read
        </p>

        <h1 className="text-4xl font-black leading-tight md:text-6xl">
          How to Build a Reading Habit That Actually Lasts
        </h1>

        <p className="mt-8 text-lg leading-8 text-gray-600">
          Starting a reading habit is easy. Maintaining it
          is where most people struggle. The secret is to
          make reading a natural part of your everyday life.
        </p>

        <p className="mt-6 text-sm text-gray-500">
          Published December 2026 · By Bookish Editorial
        </p>

      </header>

      {/* Article Content */}
      <article className="mx-auto max-w-3xl px-6 pb-24">

        <div className="mb-12 rounded-2xl bg-[#D5ED35] p-12 text-center">
          <p className="text-2xl font-bold">
            Small pages. Consistent progress. Better habits.
          </p>
        </div>

        <h2 className="mb-5 text-3xl font-bold">
          Start With Just Ten Minutes
        </h2>

        <p className="mb-8 text-lg leading-8 text-gray-600">
          Do not force yourself to read for an hour every day.
          Begin with ten minutes. A small and achievable goal
          makes it easier to remain consistent without feeling
          overwhelmed.
        </p>

        <h2 className="mb-5 text-3xl font-bold">
          Choose Books You Actually Enjoy
        </h2>

        <p className="mb-8 text-lg leading-8 text-gray-600">
          You do not have to begin with complicated classics
          or popular bestsellers. Explore different genres
          and discover the subjects that genuinely interest you.
        </p>

        <h2 className="mb-5 text-3xl font-bold">
          Create a Reading Environment
        </h2>

        <p className="mb-8 text-lg leading-8 text-gray-600">
          Find a comfortable place, keep your phone away,
          and make reading a pleasant experience. Your
          environment can influence how consistently
          you follow your routine.
        </p>

        <h2 className="mb-5 text-3xl font-bold">
          Consistency Matters More Than Speed
        </h2>

        <p className="text-lg leading-8 text-gray-600">
          Reading is not a competition. Focus on understanding
          ideas and enjoying the experience rather than
          counting how many books you finish.
        </p>

      </article>

      {/* Footer */}
      <footer className="bg-[#123C2A] px-8 py-10 text-center text-white">
        BOOKISH.
      </footer>

    </main>
  );
}

