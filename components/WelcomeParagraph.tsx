import React from 'react'

export default function WelcomeParagraph() {
  return (
    <div className="py-12">
      <h1 className="text-3xl font-extrabold leading-9 tracking-tight text-gray-900 dark:text-gray-100 sm:text-4xl sm:leading-10 md:text-6xl md:leading-14">
        Hi, I'm <span className="text-blue-600 dark:text-blue-400">Weslen</span> ⚖️👨‍💻👋
      </h1>
      <p className="mt-6 text-lg leading-7 text-gray-500 dark:text-gray-400">
        Thank you for visiting my personal blog — WTL Thoughts. This is where I share my thoughts,
        research, and insights related to law, technology, and various other interests. Any thoughts
        or opinions expressed here are entirely the author’s own and do not represent the views of
        any firm or institution.
      </p>
    </div>
  )
}
