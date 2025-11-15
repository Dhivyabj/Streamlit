import { useState } from 'react';

export default function Landing() {
  const [email, setEmail] = useState('');

  return (
    <div className="bg-black text-white font-sans">
      {/* Hero Section */}
      <section className="min-h-screen flex flex-col items-center justify-center px-6 relative">
        <img
          src="/banner.jpg" // Replace with your collage or hero image
          alt="StreamLite background"
          className="absolute inset-0 w-full h-full object-cover opacity-30 -z-10"
        />
        <div className="absolute inset-0 bg-black bg-opacity-60 -z-10"></div>

        <h1 className="text-4xl font-bold text-red-600 mb-6">StreamLite</h1>
        <h2 className="text-3xl md:text-5xl font-bold text-center max-w-3xl">
          Unlimited movies, shows, and more
        </h2>
        <p className="text-lg text-gray-300 mt-4 text-center">
          Starts at ₹149. Cancel anytime.
        </p>

        <div className="mt-8 w-full max-w-md">
          <p className="text-center text-sm mb-2">
            Ready to watch? Enter your email to create or restart your membership.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-4 py-3 rounded bg-gray-800 text-white placeholder-gray-400 focus:outline-none"
            />
            <button className="bg-red-600 px-6 py-3 rounded font-semibold hover:bg-red-700">
              Get Started
            </button>
          </div>
        </div>
      </section>

      {/* Trending Now */}
      <section className="py-12 px-6">
        <h2 className="text-2xl font-bold mb-6">Trending Now</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
          {['IDLI KADAI', 'Tehsa Kadai Love 2', 'NARASIMHA', 'DUDE', 'JOLLY L.L.B 3', 'WAR ZONE'].map((title, i) => (
            <div key={i} className="relative group">
              <img
                src={`/trending/${i + 1}.jpg`} // Replace with actual image paths
                alt={title}
                className="rounded-md w-full h-40 object-cover group-hover:opacity-80"
              />
              <span className="absolute top-2 left-2 bg-red-600 px-2 py-1 text-xs font-bold rounded">
                {i + 1}
              </span>
              <p className="mt-2 text-sm text-center">{title}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Feature Highlights */}
      <section className="py-12 px-6 bg-gray-900">
        <h2 className="text-2xl font-bold mb-6">More reasons to join</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            {
              title: 'Enjoy on your TV',
              text: 'Watch on smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players and more.',
              icon: '📺',
            },
            {
              title: 'Download your shows to watch offline',
              text: 'Save your favourites easily and always have something to watch.',
              icon: '⬇️',
            },
            {
              title: 'Watch everywhere',
              text: 'Stream unlimited movies and TV shows on your phone, tablet, laptop, and TV.',
              icon: '📱',
            },
            {
              title: 'Create profiles for kids',
              text: 'Send kids on adventures with their favourite characters in a space made just for them.',
              icon: '👧🧒',
            },
          ].map((feature, i) => (
            <div key={i} className="flex gap-4 items-start">
              <div className="text-3xl">{feature.icon}</div>
              <div>
                <h3 className="text-lg font-semibold">{feature.title}</h3>
                <p className="text-sm text-gray-300 mt-1">{feature.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-12 px-6">
        <h2 className="text-2xl font-bold mb-6">Frequently Asked Questions</h2>
        {[
          'What is StreamLite?',
          'How much does StreamLite cost?',
          'Where can I watch?',
          'How do I cancel?',
          'What can I watch on StreamLite?',
          'Is StreamLite good for kids?',
        ].map((question, i) => (
          <details key={i} className="bg-gray-800 rounded p-4 mb-4">
            <summary className="cursor-pointer font-medium">{question}</summary>
            <p className="mt-2 text-sm text-gray-300">
              {/* Add actual answers here */}
              This is a placeholder answer for "{question}". You can customize this content.
            </p>
          </details>
        ))}
      </section>

      {/* Footer */}
      <footer className="bg-gray-950 py-8 px-6 text-sm text-gray-400">
        <div className="mb-4">
          <p>Questions? Call 000-800-919-1743</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          {[
            ['FAQ', 'Investor Relations', 'Privacy', 'Speed Test'],
            ['Help Centre', 'Jobs', 'Cookie Preferences', 'Legal Notices'],
            ['Account', 'Ways to Watch', 'Corporate Info', 'Only on StreamLite'],
            ['Media Centre', 'Terms of Use', 'Contact Us'],
          ].map((column, i) => (
            <ul key={i} className="space-y-2">
              {column.map((link, j) => (
                <li key={j}>
                  <a href="#" className="hover:underline">{link}</a>
                </li>
              ))}
            </ul>
          ))}
        </div>
        <div>
          <select className="bg-gray-800 text-white px-2 py-1 rounded">
            <option>English</option>
            <option>தமிழ்</option>
            <option>हिन्दी</option>
          </select>
        </div>
        <p className="mt-4">StreamLite India</p>
      </footer>
    </div>
  );
}