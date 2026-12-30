import React from 'react';
import Experience from '../components/Experience.jsx';
import HowItWorks from '../components/HowItWorks.jsx';

/** The main page: pinned 3D scroll story, then "How we deploy". */
export default function Home() {
  return (
    <>
      <Experience />
      <HowItWorks />
    </>
  );
}
