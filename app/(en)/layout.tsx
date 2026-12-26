import Shell, { metadataFor } from "../shell";

export const metadata = metadataFor("en");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Shell lang="en-GB">{children}</Shell>;
}
