

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F8F6EE] text-[#123C2A]">

      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-6">
        <h1 className="text-2xl font-black tracking-tight">
          BOOKISH<span className="text-[#D5ED35]">.</span>
        </h1>

        <div className="hidden md:flex gap-8 text-sm font-medium">
          <a href="/">Home</a>
          <a href="/books">Books</a>
          <a href="/blog">Journal</a>
          <a href="/about">About</a>
        </div>

        <button className="rounded-full bg-[#123C2A] px-6 py-3 text-sm text-white">
          Explore Books
        </button>
      </nav>

      {/* Hero Section */}
      <section className="px-8 py-24 text-center">
        <p className="mb-5 text-sm uppercase tracking-[0.3em]">
          A little world for book lovers
        </p>

        <h2 className="mx-auto max-w-4xl text-5xl font-black leading-tight md:text-7xl">
          Find your next
          <span className="text-[#A2B52D]"> favourite </span>
          story.
        </h2>

        <p className="mx-auto mt-8 max-w-xl text-lg text-gray-600">
          Discover books that inspire you, challenge your thinking,
          and take you somewhere new.
        </p>

        <button className="mt-10 rounded-full bg-[#D5ED35] px-8 py-4 font-bold text-[#123C2A] hover:bg-[#c4dc25]">
          Discover Books →
        </button>
      </section>

      {/* Introduction */}
      <section className="bg-[#123C2A] px-8 py-20 text-center text-white">
        <p className="mb-4 text-sm uppercase tracking-widest text-[#D5ED35]">
          More than just books
        </p>

        <h2 className="mx-auto max-w-3xl text-4xl font-bold md:text-5xl">
          Stories bring people together.
        </h2>

        <p className="mx-auto mt-6 max-w-xl leading-7 text-gray-300">
          We believe every book has a story, and every reader
          has a different journey. Find yours with us.
        </p>
      </section>

      {/* Explore Categories */}
      <section className="px-8 py-20">
        <h2 className="mb-10 text-4xl font-bold">
          Explore your interests.
        </h2>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">

          <div className="rounded-2xl bg-[#E9E5D8] p-10">
            <h3 className="text-2xl font-bold">Fiction</h3>
            <p className="mt-3 text-gray-600">
              Enter worlds beyond imagination.
            </p>
          </div>

          <div className="rounded-2xl bg-[#D5ED35] p-10">
            <h3 className="text-2xl font-bold">Philosophy</h3>
            <p className="mt-3 text-gray-700">
              Question everything. Think differently.
            </p>
          </div>

          <div className="rounded-2xl bg-[#E9E5D8] p-10">
            <h3 className="text-2xl font-bold">Self Growth</h3>
            <p className="mt-3 text-gray-600">
              Become a better version of yourself.
            </p>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#123C2A] px-8 py-10 text-center text-white">
        <h2 className="text-2xl font-black">BOOKISH.</h2>
        <p className="mt-3 text-sm text-gray-300">
          Made for people who love getting lost in stories.
        </p>
      </footer>

    </main>
  );
}
