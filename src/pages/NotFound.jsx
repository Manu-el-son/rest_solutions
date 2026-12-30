import React from 'react';
import { Page, PageHero } from './ui.jsx';

export default function NotFound() {
  return (
    <Page>
      <PageHero
        crumb="REST / 404"
        index="Not found"
        eyebrow="Page not found"
        title="This page isn't on the map."
        intro="The link may be old, or the page has moved."
        ctas={[{ label: 'Back to home', to: '/', primary: true }]}
      />
    </Page>
  );
}
