import Shell, { metadataFor } from "../../shell";

export const metadata = metadataFor("pt");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Shell lang="pt-PT">{children}</Shell>;
}
