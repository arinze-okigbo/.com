import type { Metadata } from "next";
import Home from "@/components/minimal/Home";
import { JsonLd } from "@/components/seo/JsonLd";
import { ORIGIN, X_HANDLE } from "@/lib/seo/page-metadata";
import {
  PROFILE_SHORT_DESCRIPTION,
  PROFILE_TITLE,
  profileGraph,
} from "@/lib/seo/profile-ld";
import "@/components/minimal/minimal.css";

export const metadata: Metadata = {
  title: PROFILE_TITLE,
  description:
    "Arinze Okigbo works on AI, cybersecurity, and entrepreneurship. Co-founder and CEO of Splita, security engineering intern in the Office of the CISO at Cyera, computer science at NYU, Class of 2028.",
  alternates: { canonical: `${ORIGIN}/` },
  openGraph: {
    type: "profile",
    url: `${ORIGIN}/`,
    siteName: "Arinze Okigbo",
    locale: "en_US",
    title: PROFILE_TITLE,
    description: PROFILE_SHORT_DESCRIPTION,
    firstName: "Arinze",
    lastName: "Okigbo",
    username: "ArinzeOkigbo",
  },
  twitter: {
    card: "summary_large_image",
    site: X_HANDLE,
    creator: X_HANDLE,
    title: PROFILE_TITLE,
    description: PROFILE_SHORT_DESCRIPTION,
  },
};

export default function Page() {
  return (
    <>
      <JsonLd data={profileGraph} />
      <Home />
    </>
  );
}
