import React from 'react';
import Script from 'next/script'

export default function Contact() {
  return (
    <>
      <Script>{`alert("welcome to contact")`}</Script>
      <div>I am Contact</div>
    </>
  );
}

export const metadata = {
  title: "contact_title",
  description: "hey is a description of contact"
}