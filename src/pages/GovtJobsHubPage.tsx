import React from 'react';
import { getPresetsByCategory } from '../presets';
import { 
  Briefcase, 
  ArrowRight, 
  ShieldCheck, 
  FileCheck, 
  Zap,
  CheckCircle2,
  HelpCircle,
  AlertCircle
} from 'lucide-react';

interface GovtJobsHubPageProps {
  onNavigate: (route: string) => void;
}

export const GovtJobsHubPage: React.FC<GovtJobsHubPageProps> = ({ onNavigate }) => {
  const govtPresets = getPresetsByCategory('govt-jobs');

  const faqs = [
    {
      question: 'Why do government job application portals in India reject photo and signature uploads?',
      answer: 'Most portals run automated file validation scripts that inspect file size, pixel dimensions, and MIME headers. If your photo exceeds the upper kilobyte threshold, falls below the lower limit, uses incorrect aspect ratios, or has poor contrast, the server rejects the upload immediately.'
    },
    {
      question: 'Is it safe to compress biometric exam documents on this website?',
      answer: 'Yes, 100% safe. All image resizing, color conversion, and compression algorithms execute client-side directly within your browser. Your photographs, signatures, and personal documents are never transmitted to any external server or saved in the cloud.'
    },
    {
      question: 'Can I resize photos taken from my smartphone camera for govt exams?',
      answer: 'Yes. Modern smartphones produce photos between 3MB and 15MB. Our tool downsamples the resolution and optimizes JPEG quantization matrices so the image fits exact portal constraints while keeping facial features and signatures sharp.'
    },
    {
      question: 'What is the standard ink color required for signature uploads?',
      answer: 'Most statutory exam boards (such as SSC, IBPS, and State PSCs) mandate signing on plain unruled white paper with black or dark blue ink. Ruled paper or signatures written in block capital letters are generally disqualified.'
    }
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-12 py-6 sm:py-10">
      
      {/* Header with High-Intent H1 and SEO Keywords */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 text-xs font-bold">
          <Briefcase className="w-3.5 h-3.5" />
          <span>Government Job Exam Photo Tools</span>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
          Govt Job Photo &amp; Signature Resizer Online (SSC, UPSC, IBPS, Railways, Police Exams)
        </h1>

        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          Quickly crop, compress, and resize photos, signatures, thumb impressions, and handwritten declarations for SSC (CGL, CHSL, MTS, GD), UPSC, IBPS, SBI Bank PO/Clerk, Railway (RRB NTPC/Group D), State PSCs, NEET, and Police recruitment forms online. 100% free, client-side private, and guaranteed under 20KB, 50KB, or 100KB.
        </p>
      </div>

      {/* Structured SEO Guide with H2 and H3s */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed space-y-6 shadow-sm">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-3">
            Official Photo &amp; Signature Upload Guidelines for Govt Recruitment Exams
          </h2>
          <p>
            Every year, millions of ambitious aspirants across India apply for competitive central and state government recruitment examinations. These include high-stakes recruitment drives conducted by the Staff Selection Commission (SSC CGL, CHSL, MTS, CPO, GD Constable), Union Public Service Commission (UPSC Civil Services CSE, NDA, CDS, CMS), Institute of Banking Personnel Selection (IBPS PO, Clerk, SO, RRB), State Bank of India (SBI PO and Clerk), Railway Recruitment Boards (RRB NTPC, Group D, ALP, Technician), National Testing Agency (NEET, JEE, UGC NET), and State Public Service Commissions (BPSC, UPPSC, MPSC, TNPSC, RPSC).
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 space-y-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-indigo-500" />
              <span>Exact Kilobyte (KB) Limits</span>
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Photos must strictly weigh between <strong>20 KB – 50 KB</strong>, while signatures must fall between <strong>10 KB – 20 KB</strong>. Exceeding by even 0.1 KB causes instant portal upload rejection.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 space-y-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span>Pixel &amp; Print Dimensions</span>
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Standard photo size is <strong>3.5 cm x 4.5 cm</strong> (approx 413 x 531 px at 300 DPI). Signatures require <strong>4.0 cm x 2.0 cm</strong> or 140 x 60 px on unruled white paper with black/blue ink.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 space-y-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-cyan-500" />
              <span>100% In-Browser Privacy</span>
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              All image compression and dimension scaling runs directly inside your local browser via HTML5 Canvas. Your biometric photos and signatures never leave your device.
            </p>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
            How to Resize and Crop Photos for Govt Jobs in 3 Simple Steps
          </h3>
          <ol className="list-decimal list-inside space-y-2 text-sm text-slate-600 dark:text-slate-400 pl-1">
            <li><strong>Select Exam Preset:</strong> Click on your target examination board below (SSC, UPSC, IBPS, Railways, Police).</li>
            <li><strong>Upload or Drop Your Image:</strong> Drop any smartphone portrait or scanned document. Our engine auto-sets the required aspect ratio and dimensions.</li>
            <li><strong>Instant Compression &amp; Download:</strong> Use the target KB slider to reach exact constraints (e.g. 20KB–50KB) and download the compliant JPEG ready for immediate submission.</li>
          </ol>
        </div>

        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
            Top Reasons for Govt Form Rejection and How Our Tool Prevents Them
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            Form rejections commonly occur due to file weight overages, signatures uploaded in PNG instead of JPG, dark or shadow-filled backgrounds, or signatures signed in block capital letters. FreeImageResize enforces strict boundary thresholds, auto-converts HEIC/PNG/WebP to clean JPEG streams, and ensures your files meet official government notification criteria without requiring a trip to a cyber cafe.
          </p>
        </div>
      </div>

      {/* Grid of ALL Govt Exam Tools Linking via plain <a href> */}
      <div className="space-y-4">
        <div className="border-b border-slate-200 dark:border-slate-800 pb-2">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <FileCheck className="w-5 h-5 text-indigo-500" />
            <span>Select Your Government Examination Tool (SSC, UPSC, Banking, Defense &amp; State PSCs)</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Browse our dedicated exam presets to automatically format, crop, and compress photographs, signatures, left thumb impressions, and certificates.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {govtPresets.map((preset) => (
            <a
              key={preset.id}
              href={`/${preset.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(preset.slug);
              }}
              className="flex flex-col justify-between p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:border-indigo-400 dark:hover:border-indigo-600 hover:shadow-md transition-all group no-underline text-inherit"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 px-2.5 py-1 rounded-lg">
                    {preset.categoryLabel}
                  </span>
                  <span className="text-[10px] text-slate-400">
                    {preset.items.length} {preset.items.length === 1 ? 'doc' : 'docs'}
                  </span>
                </div>

                <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors mb-2">
                  {preset.title}
                </h3>

                <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-3 leading-relaxed mb-4">
                  {preset.metaDescription}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {preset.items.map((item) => (
                    <span 
                      key={item.id}
                      className="text-[10px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-2 py-0.5 rounded-md"
                    >
                      {item.label.split('(')[0].trim()}: {item.minKB ? `${item.minKB}-${item.maxKB}KB` : `${item.maxKB}KB`}
                    </span>
                  ))}
                </div>
              </div>

              <div className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-indigo-600 group-hover:bg-indigo-700 transition-colors shadow-xs">
                <span>Open {preset.title.split('(')[0].trim()}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Why Choose Section with H2 and H3s */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
          Why Aspirants Rely on FreeImageResize for Recruitment Applications
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-indigo-500" />
              <span>Zero Server Uploads &amp; Complete Privacy</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Unlike cloud-based converters that save your personal biometric files on remote servers, our client-side WebAssembly and Canvas algorithms keep 100% of your data private on your local machine.
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-500" />
              <span>Exact Kilobyte Mathematical Precision</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Our binary search optimizer calculates the exact JPEG compression matrix required to guarantee your image stays strictly under 50KB, 20KB, or 100KB without blurring or loss of facial features.
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span>Print-Ready 300 DPI Resolution</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Converts physical paper centimeters (3.5x4.5 cm, 4x2 cm) into official pixel resolutions at 300 DPI so your uploaded admit cards and scrutinies pass verification effortlessly.
            </p>
          </div>
        </div>
      </div>

      {/* FAQs Section with H2 and H3s */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-indigo-500" />
          <span>Frequently Asked Questions About Govt Exam Photo &amp; Signature Resizing</span>
        </h2>
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div 
              key={idx} 
              className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 space-y-1.5"
            >
              <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                {faq.question}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
