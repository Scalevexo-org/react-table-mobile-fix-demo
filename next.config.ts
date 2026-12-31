import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Stop `next dev` from adding an AGENTS.md file to the project.
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default nextConfig;
