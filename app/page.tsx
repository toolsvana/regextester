import type { Metadata } from 'next';
import RegexTesterTool from './components/RegexTesterTool';

export const metadata: Metadata = {
  title: 'Regex Tester — Test Regular Expressions Online',
  description: 'Test regular expressions with live matching. Debug regex patterns and learn regex syntax with instant feedback.',
  keywords: 'regex tester, regular expression tester, regex debugger, regex validator',
};

const featurePillars = [
  { title: 'Live testing', description: 'Test regex patterns instantly with real-time match highlighting.' },
  { title: 'Multiple flags', description: 'Support for global, case-insensitive, and multiline flags.' },
  { title: 'Match details', description: 'See all matches with clear display of captured groups.' },
];

const seoContent = [
  {
    title: 'Why use a regex tester',
    body: [
      'Regular expressions are powerful but complex. Writing regex patterns requires trial and error. A regex tester provides immediate feedback, showing whether patterns match as expected. This speeds up regex development and reduces debugging time significantly.',
      'Regex syntax varies between languages. While core syntax is similar, different programming languages have subtle differences. Testing regex in a browser-based tool helps verify patterns work before implementing them in code.',
      'Learning regex requires experimentation. Beginners need to see how different patterns behave. A regex tester makes learning interactive, showing immediately how changes affect matching. This accelerates the learning process.',
      'Debugging regex patterns is challenging. Complex patterns can fail in unexpected ways. A tester helps isolate problems by showing exactly what matches and what does not. This makes troubleshooting faster and more effective.',
      'Production regex needs validation. Before deploying regex to production, developers should test with various inputs. A regex tester enables comprehensive testing without writing test code.',
    ],
  },
  {
    title: 'Understanding regex syntax',
    body: [
      'Basic regex uses literal characters. The pattern "cat" matches the exact string "cat". Special characters like dots, asterisks, and brackets have special meanings. Understanding which characters are special is fundamental to regex.',
      'Character classes match sets of characters. Square brackets create character classes. The pattern [abc] matches a, b, or c. Ranges like [a-z] match any lowercase letter. Character classes simplify patterns that match multiple options.',
      'Quantifiers specify repetition. The asterisk (*) means zero or more, plus (+) means one or more, and question mark (?) means zero or one. Curly braces {n,m} specify exact repetition counts. Quantifiers make patterns flexible.',
      'Anchors match positions. The caret (^) matches the start of a line, dollar sign ($) matches the end. Word boundaries (\\b) match between word and non-word characters. Anchors ensure patterns match in the right context.',
      'Groups capture matched text. Parentheses create capturing groups. The pattern (\\d+) captures one or more digits. Groups enable extracting specific parts of matches. Non-capturing groups (?:) group without capturing.',
    ],
  },
  {
    title: 'Common regex tester use cases',
    body: [
      'Form validation uses regex patterns. Email, phone, and URL validation all use regex. Using a [Regex Tester] helps perfect validation patterns before implementation. This prevents rejecting valid inputs or accepting invalid ones.',
      'Data extraction requires precise patterns. Parsing log files, extracting data from text, and web scraping all use regex. Testing patterns ensures they capture the right data without false matches.',
      'Text search and replace needs regex. Finding and replacing text in code or documents often uses regex. Testing patterns prevents unintended replacements and ensures all target text is found.',
      'URL routing uses regex patterns. Web frameworks match URLs to handlers using regex. Testing routing patterns ensures URLs match correctly and capture parameters as expected.',
      'Syntax highlighting relies on regex. Code editors use regex to identify language constructs. Testing these patterns ensures accurate highlighting without performance issues.',
    ],
  },
  {
    title: 'Best practices for regex testing',
    body: [
      'Test with diverse inputs. Use valid inputs, invalid inputs, edge cases, and empty strings. Comprehensive testing reveals pattern weaknesses. A single test case is never sufficient.',
      'Start simple and add complexity gradually. Begin with basic patterns and add features incrementally. Test after each addition. This makes debugging easier when patterns fail.',
      'Use comments in complex patterns. Many regex flavors support comments. Document what each part of the pattern does. This helps future maintenance and debugging.',
      'Consider performance implications. Some patterns can cause catastrophic backtracking. Test patterns with long inputs to identify performance problems before production use.',
      'Validate regex across target platforms. If deploying regex to multiple languages or systems, test in each environment. Subtle differences in regex engines can cause unexpected behavior.',
    ],
  },
];

const faqs = [
  { question: 'What regex flags are supported?', answer: 'This tester supports global (g), case-insensitive (i), and multiline (m) flags. These are the most commonly used flags in JavaScript regex.' },
  { question: 'Can I test regex for other programming languages?', answer: 'This tool uses JavaScript regex. While most regex syntax is similar across languages, some features differ. Test in your target language for production use.' },
  { question: 'Why does my regex work here but not in my code?', answer: 'Different regex engines have subtle differences. Ensure you are using the same flags and escaping. Also check if your language requires different escaping for backslashes.' },
  { question: 'How do I match special characters?', answer: 'Escape special characters with backslash. For example, use \\. to match a literal period, or \\* to match an asterisk.' },
];

export default function Home() {
  return (
    <div className="bg-grid-slate min-h-screen">
      <header className="border-b border-white/10 bg-slate-950/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex flex-col gap-1">
            <a className="text-2xl font-semibold tracking-tight text-white" href="/">Regex Tester</a>
            <p className="text-sm text-slate-400">Test regular expressions</p>
          </div>
          <nav className="flex items-center gap-4 text-sm text-slate-300">
            <a className="transition hover:text-white" href="/">Home</a>
            <a className="transition hover:text-white" href="mailto:support@lightning.studio">Support</a>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-6 py-12 sm:py-16">
        <RegexTesterTool />
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {featurePillars.map((pillar) => (
            <div key={pillar.title} className="rounded-2xl border border-white/10 bg-slate-900/40 p-6">
              <h3 className="mb-2 text-lg font-semibold text-white">{pillar.title}</h3>
              <p className="text-sm leading-relaxed text-slate-300">{pillar.description}</p>
            </div>
          ))}
        </div>
        <div className="mt-16 space-y-12">
          <h2 className="text-3xl font-semibold text-white">In-depth guide</h2>
          {seoContent.map((section) => (
            <div key={section.title}>
              <h3 className="mb-4 text-xl font-semibold text-white">{section.title}</h3>
              <div className="space-y-4">
                {section.body.map((paragraph, idx) => {
                  const linkMatch = paragraph.match(/\[Regex Tester\]/);
                  if (linkMatch) {
                    const parts = paragraph.split('[Regex Tester]');
                    return (
                      <p key={idx} className="leading-relaxed text-slate-300">
                        {parts[0]}
                        <a href="https://toolsvana.com/tool/regex-tester" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 transition-colors underline decoration-cyan-400/30 hover:decoration-cyan-300">Regex Tester</a>
                        {parts[1]}
                      </p>
                    );
                  }
                  return <p key={idx} className="leading-relaxed text-slate-300">{paragraph}</p>;
                })}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-16">
          <h2 className="mb-8 text-3xl font-semibold text-white">Frequently asked questions</h2>
          <div className="space-y-6">
            {faqs.map((faq) => (
              <div key={faq.question} className="rounded-2xl border border-white/10 bg-slate-900/40 p-6">
                <h3 className="mb-2 text-lg font-semibold text-white">{faq.question}</h3>
                <p className="text-sm leading-relaxed text-slate-300">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
      <footer className="mt-16 border-t border-white/10 bg-slate-950/80 py-8 text-center text-sm text-slate-400">
        <p>All processing happens locally in your browser. Powered by Lightning Studio.</p>
      </footer>
    </div>
  );
}
