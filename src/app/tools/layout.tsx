import ToolAboutBox from '@/components/tools/ToolAboutBox';

// Adds the "About this tool" box under each tool page. Pages without an entry
// in src/data/tool-about.ts (the /tools index and the game pages) show nothing.
export default function ToolsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <ToolAboutBox />
    </>
  );
}
