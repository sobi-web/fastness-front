"use client";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import AgentList from "@/components/agents/AgentList";

export default function AgentsPage() {
  return (
    <>
      <Header />
      <AgentList />
      <Footer />
    </>
  );
}
