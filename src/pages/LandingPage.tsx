import React from 'react';
import { Link } from 'react-router-dom';

const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-8" style={{ fontFamily: 'Inter, sans-serif' }}>
      <div className="max-w-2xl w-full">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
          </h1>
          <p className="text-xl text-gray-600 mb-4">
            Hi, I am Bharathi Shekar.
          </p>
          <img
            src="/myphotolightercroppedsmaller.png"
            alt="Bharathi Shekar"
            className="rounded-lg mx-auto mb-8"
          />
        </div>

        <div className="space-y-6 mb-12">
          <div className="bg-gray-50 rounded-lg p-6 hover:bg-gray-100 transition-colors">
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">Work Experience</h2>
            <p className="text-gray-700">
              Product & Engineering roles at Zeta, Ola, Yahoo, and Sun Microsystems.{' '}
              <a
                href="https://www.linkedin.com/in/bharathishekar/?originalSubdomain=in"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-700 hover:text-gray-900 underline"
              >
                LinkedIn
              </a>
            </p>
          </div>

          <div className="bg-gray-50 rounded-lg p-6 hover:bg-gray-100 transition-colors">
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">Innovation</h2>
            <p className="text-gray-700">
              <a
                href="https://patents.google.com/?inventor=Bharathi+Shekar"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-700 hover:text-gray-900 underline"
              >
                17 granted patents
              </a>{' '}
              spanning computer vision, data analytics, and search
            </p>
          </div>

          <div className="bg-gray-50 rounded-lg p-6 hover:bg-gray-100 transition-colors">
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">Side Hustles</h2>
            <p className="text-gray-700">
              Founded <a href="/sametyme-light.html" className="text-gray-700 hover:text-gray-900 underline">SameTyme</a>, <a href="/easymilk-light.html" className="text-gray-700 hover:text-gray-900 underline">EasyMilk</a>, <a href="/zukzukone-light.html" className="text-gray-700 hover:text-gray-900 underline">ZukZukOne</a>, and other SaaS products. Tinkering with {' '}
              <a
                href="https://www.howpayments.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-700 hover:text-gray-900 underline"
              >
                HowPayments
              </a>
              {' '} and {' '}
              <a
                href="https://bankstatz.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-700 hover:text-gray-900 underline"
              >
                BankStatz
              </a>
              .{' '}
            </p>
          </div>

          <div className="bg-gray-50 rounded-lg p-6 hover:bg-gray-100 transition-colors">
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">Movies</h2>
            <p className="text-gray-700">

              <a
                href="https://cubicletalkies.wordpress.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-700 hover:text-gray-900 underline"
              >
                Cubicle Talkies
              </a>
              , a conversational style blog.{' '}
              <a
                href="https://www.youtube.com/watch?v=esyuA1g8BqU"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-700 hover:text-gray-900 underline"
              >
                A small video
              </a>{' '}
              that I wrote, directed and edited.
            </p>
          </div>
        </div>

        <div className="text-center">
          <Link
            to="/matrix"
            className="inline-block bg-gray-900 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-800 transition-colors shadow-lg hover:shadow-xl"
          >
            Enter The Matrix
          </Link>
          <p className="mt-4 text-sm text-gray-500">
            Understand my work with an interactive command-line interface
          </p>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
