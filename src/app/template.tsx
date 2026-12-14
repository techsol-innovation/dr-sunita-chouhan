import { PageReveal } from "@/components/motion/PageReveal";

// Remounts on every navigation, so each page plays its entrance afresh.
export default function Template({ children }: { children: React.ReactNode }) {
  return <PageReveal>{children}</PageReveal>;
}
