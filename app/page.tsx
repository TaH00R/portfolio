import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import GithubActivity from "@/components/GithubActivity";
import TechStack from "@/components/TechStack";
import CurrentlyWorkingOn from "@/components/CurrentlyWorkingOn";
import Projects from "@/components/Projects";
import Blogs from "@/components/Blogs";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import { currentProject } from "@/data/projects";
import {
  getLatestCommit,
  getMergedPullRequests,
  getStars,
} from "@/lib/github";

export default async function Home() {
  // Runs at build time. The deploy workflow provides a token because its
  // shared runners often exceed GitHub's anonymous rate limit.
  const token = process.env.GITHUB_TOKEN;
  const init = token
    ? { headers: { Authorization: `Bearer ${token}` } }
    : undefined;

  const [latestCommit, pullRequests, stars] = await Promise.all([
    getLatestCommit(currentProject.repo, init),
    getMergedPullRequests(init),
    getStars(init),
  ]);

  return (
    <>
      <Navbar />

      <main className="bg-[#0b0b0b] text-white min-h-screen">
        <Hero />

        <GithubActivity />

        <TechStack />

        <CurrentlyWorkingOn
          initialCommit={latestCommit}
          initialStars={stars}
        />

        <Projects initialStars={stars} />

        <Blogs />

        <Experience pullRequests={pullRequests} />

        <Footer />
      </main>
    </>
  );
}