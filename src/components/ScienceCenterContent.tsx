'use client';

import {
  FaFileAlt, FaSearch, FaLightbulb, FaProjectDiagram, FaPenFancy, FaMicrophone,
  FaFilm, FaUserCheck, FaYoutube, FaQuoteRight, FaLanguage, FaLock, FaCoins, FaCloud,
} from 'react-icons/fa';

export function ScienceCenterContent() {
  return (
    <div className="space-y-8">

      {/* Project Overview */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">Project Overview</h2>
        <p className="text-gray-400 mb-4">
          The AI Thoughts Project turns a scientific paper into short narrated explainer videos. It picks the
          paper&apos;s best idea and makes two videos about it:
          <strong className="text-gray-300"> Simply Explained</strong> (under a minute, for a general
          audience) and <strong className="text-gray-300">Deep Dive</strong> (step by step, under three
          minutes, with the equations). Each comes in English, Canadian French and Modern Standard Arabic.
        </p>
        <p className="text-gray-400 mb-4">
          A nightly job picks a new AI paper from arXiv, runs it through the whole pipeline and
          uploads the finished Shorts to YouTube. Along the way the system keeps a
          <strong className="text-gray-300"> knowledge graph</strong> of every idea it has seen, so it
          can tell whether a new paper repeats, extends or contradicts earlier work.
        </p>
        <p className="text-gray-400">
          Every video credits and links the original paper, and says that the narration is a synthetic
          voice and the animations are generated.
        </p>
      </section>

      {/* Pipeline */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">How It Works</h2>
        <div className="space-y-3">
          {[
            {
              icon: <FaSearch className="w-5 h-5 text-blue-400" />,
              step: '1. Pick and Fetch',
              desc: 'Papers come from an arXiv ID, a DOI, an uploaded PDF, or the daily pick, which ranks new arXiv papers using Hugging Face upvotes, Hacker News discussion and Wikipedia interest in their topics. Licenses are checked, and an index by DOI, arXiv ID and file hash means no paper is processed twice.'
            },
            {
              icon: <FaFileAlt className="w-5 h-5 text-cyan-400" />,
              step: '2. Parse',
              desc: 'Azure Document Intelligence turns the PDF into Markdown with LaTeX formulas and page and section anchors. References are removed before anything goes to a model.'
            },
            {
              icon: <FaLightbulb className="w-5 h-5 text-yellow-400" />,
              step: '3. Extract and Select Ideas',
              desc: 'An LLM proposes five candidate ideas with verbatim evidence quotes. A plain-text quote check, an embedding duplicate check and a separate support check against the whole paper narrow them to the top three.'
            },
            {
              icon: <FaProjectDiagram className="w-5 h-5 text-purple-400" />,
              step: '4. Cross-check Against Memory',
              desc: 'Each idea is compared with every idea seen before, using hybrid keyword and vector search, and labelled novel, extends, refines, contradicts or duplicate. Ideas, concepts, domains and relations go into a SQLite knowledge graph that is backed up to Azure after every run.'
            },
            {
              icon: <FaPenFancy className="w-5 h-5 text-pink-400" />,
              step: '5. Storyboards and Translation',
              desc: 'Both English storyboards are written within strict length limits, then translated into French and Arabic within per-language word budgets, using a 36-term glossary. Each translation is translated back to English to flag changes in meaning.'
            },
            {
              icon: <FaMicrophone className="w-5 h-5 text-green-400" />,
              step: '6. Narration',
              desc: 'Azure Speech narrates each script and returns word timings, which drive the animation cues and the captions.'
            },
            {
              icon: <FaFilm className="w-5 h-5 text-orange-400" />,
              step: '7. Animation and Assembly',
              desc: 'The model writes a scene spec (components plus the actions that change them as the narration goes), which is rendered with Manim. Each scene goes through layout, pacing and video checks, with up to three repair rounds. A vision critic scores keyframes, and FFmpeg assembles the final 1080×1920 video with burned-in captions and audio normalized to −14 LUFS.'
            },
            {
              icon: <FaUserCheck className="w-5 h-5 text-teal-400" />,
              step: '8. Review Gates',
              desc: 'Storyboards and finished videos each pass a gate. By default the pipeline approves them on its automatic checks; it can also be set so that a person approves every storyboard and video in a local review page.'
            },
            {
              icon: <FaYoutube className="w-5 h-5 text-red-400" />,
              step: '9. Publish',
              desc: 'Approved videos are uploaded through the YouTube Data API with a title, description and tags written in each language, plus a thumbnail, captions and playlist placement. Daily API quota is tracked so uploads stay within limits.'
            },
          ].map(({ icon, step, desc }) => (
            <div key={step} className="bg-gray-800 p-4 rounded-lg flex gap-4 items-start">
              <div className="mt-0.5 shrink-0">{icon}</div>
              <div>
                <h3 className="text-gray-200 font-medium mb-1">{step}</h3>
                <p className="text-gray-400 text-sm">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Design choices */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">Key Design Choices</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-gray-800 p-4 rounded-lg">
            <FaQuoteRight className="w-6 h-6 text-yellow-400 mb-2" />
            <h3 className="text-lg font-medium text-gray-200 mb-2">Grounded in the Paper</h3>
            <p className="text-gray-400 text-sm">Every evidence quote must appear in the paper, checked by text matching rather than AI. A separate model call then checks each claim against the full paper: unsupported details are removed, and an idea whose summary isn&apos;t supported is dropped.</p>
          </div>
          <div className="bg-gray-800 p-4 rounded-lg">
            <FaFilm className="w-6 h-6 text-orange-400 mb-2" />
            <h3 className="text-lg font-medium text-gray-200 mb-2">Explainer-style Animation</h3>
            <p className="text-gray-400 text-sm">Each scene is carried by one picture (function plots, vector spaces, networks, attention links, matrices) that changes with every sentence. Each object keeps one color throughout, and on-screen text is capped at 12 words, so the videos stay readable on a phone.</p>
          </div>
          <div className="bg-gray-800 p-4 rounded-lg">
            <FaLanguage className="w-6 h-6 text-blue-400 mb-2" />
            <h3 className="text-lg font-medium text-gray-200 mb-2">Three Languages</h3>
            <p className="text-gray-400 text-sm">Word budgets per language are based on measured speaking rates, so translations fit the length caps. Arabic text, lists and cards read right to left, while equations, charts and code stay left to right.</p>
          </div>
          <div className="bg-gray-800 p-4 rounded-lg">
            <FaCoins className="w-6 h-6 text-green-400 mb-2" />
            <h3 className="text-lg font-medium text-gray-200 mb-2">Cost Controls</h3>
            <p className="text-gray-400 text-sm">Every model call is costed and recorded in a monthly ledger. A per-paper cap stops a run that overspends, and a monthly guard stops new runs before the Azure budget is reached. Each stage saves a checkpoint, so re-running a paper never pays twice for finished work.</p>
          </div>
        </div>
      </section>

      {/* Architecture */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">Architecture</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-gray-800 p-4 rounded-lg">
            <FaCloud className="w-6 h-6 text-blue-400 mb-2" />
            <h3 className="text-lg font-medium text-gray-200 mb-2">Azure Infrastructure</h3>
            <p className="text-gray-400 text-sm">About 25 resources are provisioned with Terraform through the Azure Developer CLI. Azure OpenAI, Document Intelligence and Speech handle the AI work; Blob Storage holds papers, checkpoints, videos and backups; the nightly job runs in Azure Container Apps from a Docker image with the Manim and FFmpeg toolchain.</p>
          </div>
          <div className="bg-gray-800 p-4 rounded-lg">
            <FaLock className="w-6 h-6 text-purple-400 mb-2" />
            <h3 className="text-lg font-medium text-gray-200 mb-2">No Keys Anywhere</h3>
            <p className="text-gray-400 text-sm">API keys are disabled on every Azure service. The job signs in with a managed identity, GitHub Actions deploys through OpenID Connect, and YouTube refresh tokens live in Azure Key Vault.</p>
          </div>
        </div>
      </section>

      {/* Watch */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">Watch the Videos</h2>
        <div className="flex flex-wrap gap-3">
          <a
            href="https://www.youtube.com/channel/UCdb4Sv7b8Q40trzjuTNUEDQ"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg"
          >
            <FaYoutube /> AIThoughts (English)
          </a>
          <a
            href="https://www.youtube.com/channel/UClYsyVU213A37ZoAQByXSbQ"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg"
          >
            <FaYoutube /> AIThoughtsFr (French)
          </a>
        </div>
      </section>

    </div>
  );
}
