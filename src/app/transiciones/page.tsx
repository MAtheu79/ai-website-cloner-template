import type { Metadata } from "next";
import { TransitionsDemo } from "@/components/transitions/TransitionsDemo";

export const metadata: Metadata = {
  title: "Transiciones espaciales y de máscara",
  description: "Shared element, container transform, zoom, 3D flip, circular reveal y wipe.",
};

export default function TransicionesPage() {
  return <TransitionsDemo />;
}
