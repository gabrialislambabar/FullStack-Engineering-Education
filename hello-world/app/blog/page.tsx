

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-[#F8F6EE] text-[#123C2A]">

      {/* Header */}
      <nav className="flex items-center justify-between px-8 py-6">
        <h1 className="text-2xl font-black">
          BOOKISH<span className="text-[#D5ED35]">.</span>
        </h1>

        <a href="/" className="text-sm font-medium">
          ← Back to Home
        </a>
      </nav>

      {/* Blog Introduction */}
      <section className="px-8 py-24 text-center">
        <p className="mb-5 text-sm uppercase tracking-[0.3em]">
          The Bookish Journal
        </p>

        <h2 className="text-5xl font-black md:text-7xl">
          Words worth
          <span className="text-[#A2B52D]"> reading.</span>
        </h2>

        <p className="mx-auto mt-7 max-w-xl text-lg text-gray-600">
          Thoughts, stories, recommendations, and ideas
          for curious minds and passionate readers.
        </p>
      </section>

      {/* Featured Blog */}
      <section className="px-8 pb-16">
        <div className="rounded-3xl bg-[#123C2A] p-10 text-white md:p-16">

          <p className="mb-5 text-sm uppercase tracking-widest text-[#D5ED35]">
            Featured Article
          </p>

          <h2 className="max-w-2xl text-4xl font-bold md:text-5xl">
            Why reading books still matters in a digital world.
          </h2>

          <p className="mt-6 max-w-xl leading-7 text-gray-300">
            Discover why books continue to shape our minds,
            improve our thinking, and influence our lives.
          </p>

          <a
            href="/blog/why-reading-matters"
            className="mt-8 inline-block rounded-full bg-[#D5ED35] px-7 py-3 font-bold text-[#123C2A]"
          >
            Read Article →
          </a>

        </div>
      </section>

      {/* Recent Articles */}
      <section className="px-8 py-16">

        <div className="mb-10 flex items-center justify-between">
          <h2 className="text-3xl font-bold">
            From the Journal
          </h2>

          <span className="text-sm text-gray-500">
            Explore our stories
          </span>
        </div>

        <div className="grid gap-8 md:grid-cols-2">

          <article className="rounded-2xl bg-[#E9E5D8] p-8">
            <p className="text-sm text-gray-500">
              Reading · 5 min read
            </p>

            <h3 className="mt-5 text-2xl font-bold">
              Why Reading Books Still Matters
            </h3>

            <p className="mt-4 leading-7 text-gray-600">
              An exploration of reading, imagination,
              and intellectual development.
            </p>

            <a
              href="/blog/why-reading-matters"
              className="mt-6 inline-block font-bold underline"
            >
              Read More →
            </a>
          </article>

          <article className="rounded-2xl bg-[#D5ED35] p-8">
            <p className="text-sm text-gray-700">
              Habits · 4 min read
            </p>

            <h3 className="mt-5 text-2xl font-bold">
              How to Build a Reading Habit
            </h3>

            <p className="mt-4 leading-7 text-gray-700">
              Small changes that can help you become
              a consistent reader.
            </p>

            <a
              href="/blog/build-reading-habit"
              className="mt-6 inline-block font-bold underline"
            >
              Read More →
            </a>
          </article>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#123C2A] px-8 py-10 text-center text-white">
        <h2 className="text-2xl font-black">BOOKISH.</h2>
        <p className="mt-3 text-sm text-gray-300">
          Read. Discover. Repeat.
        </p>
      </footer>

    </main>
  );
}
