import { createFileRoute } from "@tanstack/react-router";
import { LakuApp } from "@/components/laku-app";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return <LakuApp />;
}
