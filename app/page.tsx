import { TerminalShell } from '@/components/terminal';

export default function Home() {
  return (
    <div className="flex flex-col h-screen w-screen bg-black">
      <TerminalShell />
    </div>
  );
}
