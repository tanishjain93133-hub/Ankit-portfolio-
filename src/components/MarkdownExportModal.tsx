import {useEffect, useMemo, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {Check, Copy, Download, X} from 'lucide-react';
import {
  buildCinematicPromptsMarkdown,
  buildPortfolioMarkdown,
  CINEMATIC_3D_PROMPTS,
} from '../data/portfolioData';

interface MarkdownExportModalProps {
  isOpen: boolean;
  initialTab?: 'portfolio' | 'prompts';
  onClose: () => void;
}

export function MarkdownExportModal({
  isOpen,
  initialTab = 'portfolio',
  onClose,
}: MarkdownExportModalProps) {
  const [activeTab, setActiveTab] = useState<'portfolio' | 'prompts'>(initialTab);
  const [copied, setCopied] = useState(false);
  const [copiedPromptId, setCopiedPromptId] = useState<string | null>(null);

  const portfolioMd = useMemo(() => buildPortfolioMarkdown(), []);
  const promptsMd = useMemo(() => buildCinematicPromptsMarkdown(), []);

  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
    }
  }, [isOpen, initialTab]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const activeText = activeTab === 'portfolio' ? portfolioMd : promptsMd;

  const handleCopyAll = async () => {
    try {
      await navigator.clipboard.writeText(activeText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleCopySinglePrompt = async (id: string, promptText: string) => {
    try {
      await navigator.clipboard.writeText(promptText);
      setCopiedPromptId(id);
      setTimeout(() => setCopiedPromptId(null), 1800);
    } catch {
      setCopiedPromptId(null);
    }
  };

  const handleDownloadMd = () => {
    const blob = new Blob([activeText], {type: 'text/markdown;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download =
      activeTab === 'portfolio'
        ? 'ankit-suthar-interior-design-portfolio.md'
        : 'ankit-suthar-3d-render-prompts.md';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="markdown-modal-backdrop"
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: 0.18}}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 md:p-8 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="markdown-modal-title"
          onClick={onClose}
        >
          <motion.div
            key="markdown-modal-panel"
            initial={{opacity: 0, scale: 0.96, y: 12}}
            animate={{opacity: 1, scale: 1, y: 0}}
            exit={{opacity: 0, scale: 0.96, y: 12}}
            transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
            className="w-full max-w-4xl max-h-[88vh] flex flex-col bg-[#0D121E] text-[#E2E8F0] rounded-2xl border border-white/12 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 border-b border-white/10">
              <div>
                <h3
                  id="markdown-modal-title"
                  className="text-lg font-semibold tracking-tight text-white"
                >
                  Portfolio Copy & 3D Render Prompts
                </h3>
                <p className="text-xs text-slate-400">
                  Copy structured Markdown copy or ultra-cinematic 3D scene generation specs.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <div className="flex items-center gap-1 p-1 bg-white/5 border border-white/10 rounded-lg mr-1">
                  <button
                    type="button"
                    onClick={() => setActiveTab('portfolio')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      activeTab === 'portfolio'
                        ? 'bg-[#06B6D4] text-[#07090F] font-semibold'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Portfolio MD
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('prompts')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      activeTab === 'prompts'
                        ? 'bg-[#F59E0B] text-[#07090F] font-semibold'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    4 Cinematic 3D Prompts
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleDownloadMd}
                  className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-slate-200 border border-white/15 rounded-lg hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>.md</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyAll}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#07090F] bg-[#06B6D4] hover:bg-[#22D3EE] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy All</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close export modal"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/15 text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto bg-[#07090F] p-6">
              {activeTab === 'portfolio' ? (
                <pre className="whitespace-pre-wrap font-mono text-xs leading-relaxed text-slate-200 bg-[#0D121E] border border-white/10 rounded-xl p-5">
                  {portfolioMd}
                </pre>
              ) : (
                <div className="space-y-5">
                  {CINEMATIC_3D_PROMPTS.map((item) => (
                    <div
                      key={item.id}
                      className="bg-[#0D121E] border border-white/10 rounded-xl p-5 space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/10">
                        <div>
                          <span className="font-mono text-xs text-[#F59E0B]">
                            Scene {item.index}
                          </span>
                          <h4 className="text-base font-semibold text-white">{item.title}</h4>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCopySinglePrompt(item.id, item.promptText)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#06B6D4] border border-[#06B6D4]/30 hover:bg-[#06B6D4]/10 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          {copiedPromptId === item.id ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              <span>Prompt Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>Copy Prompt</span>
                            </>
                          )}
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-300">
                        <div>
                          <span className="text-slate-400">Camera Angle: </span>
                          {item.cameraAngle}
                        </div>
                        <div>
                          <span className="text-slate-400">Lighting Temp: </span>
                          {item.lightingTemp}
                        </div>
                        <div>
                          <span className="text-slate-400">Material Textures: </span>
                          {item.materialTextures}
                        </div>
                        <div>
                          <span className="text-slate-400">Renderer Specs: </span>
                          {item.rendererSpecs}
                        </div>
                      </div>

                      <p className="text-xs font-mono leading-relaxed text-cyan-200 bg-[#07090F] border border-cyan-500/20 rounded-lg p-3.5">
                        {item.promptText}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
