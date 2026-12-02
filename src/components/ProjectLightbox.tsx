import {useEffect, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {Check, Copy, Layers, X} from 'lucide-react';
import {
  buildSingleProjectMarkdown,
  type ProjectCaseStudy,
} from '../data/portfolioData';
import {BlueprintSchematics} from './BlueprintSchematics';

interface ProjectLightboxProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
}

export function ProjectLightbox({project, onClose}: ProjectLightboxProps) {
  const [viewMode, setViewMode] = useState<'render' | 'cad'>('cad');
  const [copied, setCopied] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [cadImgError, setCadImgError] = useState(false);

  useEffect(() => {
    setViewMode(project?.floorplanUrl ? 'cad' : 'render');
    setCopied(false);
    setImgError(false);
    setCadImgError(false);
  }, [project?.id, project?.floorplanUrl]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  const handleCopyProject = async () => {
    if (!project) return;
    const md = buildSingleProjectMarkdown(project);
    try {
      await navigator.clipboard.writeText(md);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-lightbox-backdrop"
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 md:p-8 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-project-title"
          onClick={onClose}
        >
          <motion.div
            key={project.id}
            initial={{opacity: 0, scale: 0.96, y: 12}}
            animate={{opacity: 1, scale: 1, y: 0}}
            exit={{opacity: 0, scale: 0.96, y: 12}}
            transition={{duration: 0.25, ease: [0.16, 1, 0.3, 1]}}
            className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto bg-[#0D121E] text-[#E2E8F0] rounded-2xl border border-white/12 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Modal Header */}
            <div className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-4 bg-[#0D121E]/95 backdrop-blur-md border-b border-white/10 px-6 py-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <span className="font-mono tabular-nums text-[#06B6D4]">
                    Project {project.index}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="truncate">{project.projectType}</span>
                </div>
                <h3
                  id="lightbox-project-title"
                  className="text-xl md:text-2xl font-semibold tracking-tight text-white"
                >
                  {project.title}
                </h3>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <div className="flex items-center gap-1 p-1 bg-white/5 border border-white/10 rounded-lg">
                  <button
                    type="button"
                    onClick={() => setViewMode('cad')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B] ${
                      viewMode === 'cad'
                        ? 'bg-[#F59E0B] text-[#07090F] font-semibold'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    2D Floorplan
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('render')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4] ${
                      viewMode === 'render'
                        ? 'bg-[#06B6D4] text-[#07090F] font-semibold'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    3D Visualization
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleCopyProject}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-slate-200 border border-white/15 rounded-lg hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4]"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#06B6D4]" />
                      <span>Copied MD</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Case Study</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close project details"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/15 text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06B6D4]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Media Viewport */}
            <div className="p-6 md:p-8 space-y-8">
              <div className="aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#090D16] border border-white/10">
                <AnimatePresence mode="wait">
                  {viewMode === 'render' ? (
                    <motion.div
                      key="render-view"
                      initial={{opacity: 0}}
                      animate={{opacity: 1}}
                      exit={{opacity: 0}}
                      transition={{duration: 0.2}}
                      className="w-full h-full"
                    >
                      {imgError ? (
                        <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-[#090D16] text-slate-300 p-6 text-center">
                          <Layers className="w-8 h-8 text-[#06B6D4]" />
                          <p className="text-sm font-medium text-white">{project.title}</p>
                          <p className="text-xs text-slate-400">{project.drawingSheetRef}</p>
                        </div>
                      ) : (
                        <img
                          src={project.imageUrl}
                          alt={project.imageAlt}
                          referrerPolicy="no-referrer"
                          onError={() => setImgError(true)}
                          className="w-full h-full object-cover"
                        />
                      )}
                    </motion.div>
                  ) : (
                    <motion.div
                      key="cad-view"
                      initial={{opacity: 0}}
                      animate={{opacity: 1}}
                      exit={{opacity: 0}}
                      transition={{duration: 0.2}}
                      className="w-full h-full"
                    >
                      {project.floorplanUrl && !cadImgError ? (
                        <div
                          className={`w-full h-full p-4 flex items-center justify-center ${
                            project.floorplanBg === 'light' ? 'bg-white' : 'bg-[#020408]'
                          }`}
                        >
                          <img
                            src={project.floorplanUrl}
                            alt={project.floorplanAlt ?? project.title}
                            referrerPolicy="no-referrer"
                            onError={() => setCadImgError(true)}
                            className="w-full h-full object-contain"
                          />
                        </div>
                      ) : (
                        <BlueprintSchematics
                          type={project.categoryKey}
                          sheetRef={project.drawingSheetRef}
                        />
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Tabular Metrics Strip */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 border-y border-white/10 py-5">
                {project.layoutMetrics.map((metric) => (
                  <div key={metric.label}>
                    <div className="text-xs text-slate-400">{metric.label}</div>
                    <div className="mt-1 text-base font-semibold font-mono tabular-nums text-[#F59E0B]">
                      {metric.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Case Study Copy Grid */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                <div className="md:col-span-5 space-y-6">
                  <div>
                    <h4 className="text-sm font-semibold text-white">
                      Design Concept & Spatial Challenge
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {project.conceptAndChallenge}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">Software Stack</h4>
                    <p className="mt-2 text-sm text-[#06B6D4]">
                      {project.softwareUsed.join(' · ')}
                    </p>
                  </div>
                </div>

                <div className="md:col-span-7">
                  <h4 className="text-sm font-semibold text-white">
                    Key Features & Layout Details
                  </h4>
                  <ul className="mt-3 space-y-3">
                    {project.keyFeatures.map((feature, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-3 text-sm leading-relaxed text-slate-300"
                      >
                        <span className="font-mono text-xs text-[#F59E0B] pt-0.5 tabular-nums shrink-0">
                          0{index + 1}
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Full Space Breakdown Grid */}
              {project.spaceBreakdown && project.spaceBreakdown.length > 0 && (
                <div className="pt-6 border-t border-white/10">
                  <h4 className="text-sm font-semibold text-white mb-4">
                    Detailed Space Description & Zone Program
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {project.spaceBreakdown.map((item, idx) => (
                      <div
                        key={item.zone}
                        className="rounded-xl bg-[#07090F]/80 border border-white/10 p-4 space-y-1.5"
                      >
                        <div className="flex items-center justify-between text-xs font-mono">
                          <span className="text-[#06B6D4]">0{idx + 1}</span>
                          <span className="text-[#F59E0B]">{item.zone}</span>
                        </div>
                        <p className="text-xs leading-relaxed text-slate-300">
                          {item.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
