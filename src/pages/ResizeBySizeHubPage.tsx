import React from 'react';
import { getPresetsByCategory } from '../presets';
import { 
  Maximize2, 
  ArrowRight, 
  Zap, 
  Layers, 
  HelpCircle,
  FileCheck
} from 'lucide-react';

interface ResizeBySizeHubPageProps {
  onNavigate: (route: string) => void;
}

export const ResizeBySizeHubPage: React.FC<ResizeBySizeHubPageProps> = ({ onNavigate }) => {
  const kbPresets = getPresetsByCategory('resize-to-kb');
  const dimPresets = getPresetsByCategory('dimensions');

  const faqs = [
    {
      question: 'How does binary search compression achieve exact target KB sizes?',
      answer: 'Our in-browser compression engine iteratively tests JPEG/WebP quality quantization parameters between 0.05 and 0.98. If an image is too large, it lowers quality; if under the target, it raises quality until the resulting file size sits comfortably just below your desired kilobyte threshold.'
    },
    {
      question: 'Will reducing an image to 20KB or 50KB make it blurry?',
      answer: 'Not if dimensions are proportional. Our engine balances canvas downsampling with chroma subsampling. By maintaining high contrast around text and facial features, the output remains sharp on standard screens.'
    },
    {
      question: 'How do you convert physical dimensions (cm/mm/inches) to digital pixels?',
      answer: 'At standard professional print resolution (300 DPI), 1 inch equals 300 pixels, and 1 centimeter equals approximately 118.11 pixels. Formula: Pixels = (Centimeters / 2.54) * DPI. Our tool performs this calculation automatically.'
    },
    {
      question: 'Can I compress images to an exact KB without uploading them to a server?',
      answer: 'Yes! FreeImageResize runs 100% inside your web browser using HTML5 Canvas and local JavaScript. Your images never leave your computer or phone.'
    }
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-12 py-6 sm:py-10">
      
      {/* Header with High-Intent H1 and SEO Keywords */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 text-xs font-bold">
          <Maximize2 className="w-3.5 h-3.5" />
          <span>Kilobyte Targets &amp; Dimensional Calibration</span>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
          Resize Images by KB Size &amp; Dimensions Online (10KB, 20KB, 50KB, 100KB, 200KB, 1080x1080)
        </h1>

        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          Compress JPG, PNG, WebP, and HEIC images to exact target kilobyte thresholds (10KB, 20KB, 50KB, 100KB, 200KB, 500KB, 1MB) or scale to custom pixel resolutions, percentage ratios, and physical print centimeters or inches at 300 DPI. 100% free, private in-browser, and instant.
        </p>
      </div>

      {/* Structured SEO Guide with H2 and H3s */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed space-y-6 shadow-sm">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-3">
            Comprehensive Image Compression by Exact Kilobytes and Custom Dimensions
          </h2>
          <p>
            In the modern digital landscape, image file weight and pixel dimensions dictate whether a digital document will be accepted by an online application portal, display crisply on high-density Retina and OLED screens, or transmit reliably across constrained mobile network bandwidth. High-resolution camera sensors on modern smartphones capture uncompressed photographs ranging from 12 megapixels to over 108 megapixels, generating raw output files that routinely span between 3 megabytes and 25 megabytes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 space-y-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-indigo-500" />
              <span>Target Kilobyte Limits</span>
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Select precise limits like <strong>10KB, 20KB, 50KB, 100KB, 200KB, or 500KB</strong>. Mathematical binary search calculates optimal JPEG quantization to guarantee files stay below the ceiling.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 space-y-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-amber-500" />
              <span>Custom Pixel Resolutions</span>
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Scale images to standard HD and Web resolutions: <strong>1080x1080, 1920x1080, 1280x720, 800x600</strong>, or define custom width and height with aspect ratio locking.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 space-y-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <Maximize2 className="w-4 h-4 text-emerald-500" />
              <span>Physical Units at 300 DPI</span>
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Specify print measurements in <strong>centimeters (cm), millimeters (mm), or inches</strong>. Automatic formula conversion: <em>Pixels = (Centimeters / 2.54) * 300 DPI</em>.
            </p>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
            Mathematical Binary-Search Compression Explained (Zero Blur or Visual Artifacts)
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            Crude online compressors rely on fixed compression steps that often crush image quality into pixelated, unreadable artifacts. FreeImageResize executes a mathematical binary search across JPEG and WebP quantization tables. It iteratively converges on the exact quality threshold where the compressed payload sits comfortably below your specified kilobyte target while retaining maximum edge clarity, text sharpness, and color fidelity.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
            How to Convert Centimeters and Inches to Pixels at 300 DPI for High-Res Print
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            When preparing documents for physical print, brochures, or passport applications, pixel count depends directly on dots per inch (DPI). At the professional printing standard of 300 DPI, 1 inch equals 300 pixels and 1 cm equals approximately 118.11 pixels. Our Dimensional Resizer handles this calculation automatically, ensuring your digital files produce crisp, razor-sharp prints without manual math.
          </p>
        </div>
      </div>

      {/* Section 1: Resize to KB Grid with plain <a href> */}
      <div className="space-y-4">
        <div className="border-b border-slate-200 dark:border-slate-800 pb-2">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Zap className="w-5 h-5 text-indigo-500" />
            <span>Resize Images to Exact Kilobyte (KB) Target Limits</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Choose a target file weight to compress your JPG, PNG, or WebP image below portal upload ceilings.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {kbPresets.map((preset) => (
            <a
              key={preset.id}
              href={`/${preset.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(preset.slug);
              }}
              className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs hover:border-indigo-400 dark:hover:border-indigo-600 hover:shadow-md transition-all flex flex-col justify-between no-underline text-inherit group"
            >
              <div>
                <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 px-2 py-0.5 rounded">
                  {preset.categoryLabel}
                </span>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white mt-2 mb-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {preset.title.split('Online')[0].trim()}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mb-3">
                  {preset.metaDescription}
                </p>
              </div>

              <div className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-semibold text-white bg-indigo-600 group-hover:bg-indigo-700 transition-colors">
                <span>Compress to {preset.items[0]?.maxKB} KB</span>
                <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Section 2: Resize by Dimensions Grid with plain <a href> */}
      <div className="space-y-4">
        <div className="border-b border-slate-200 dark:border-slate-800 pb-2">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Layers className="w-5 h-5 text-indigo-500" />
            <span>Resize by Pixel Dimensions, Aspect Ratios &amp; Physical Print Units</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Pixel resolutions, aspect ratio cropping, percentage downscaling, and print-ready centimeters or inches at 300 DPI.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {dimPresets.map((preset) => (
            <a
              key={preset.id}
              href={`/${preset.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(preset.slug);
              }}
              className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs hover:border-indigo-400 dark:hover:border-indigo-600 hover:shadow-md transition-all flex flex-col justify-between no-underline text-inherit group"
            >
              <div>
                <span className="text-[10px] font-bold text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/60 px-2 py-0.5 rounded">
                  {preset.categoryLabel}
                </span>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white mt-2 mb-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {preset.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mb-3">
                  {preset.metaDescription}
                </p>
              </div>

              <div className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-semibold text-white bg-indigo-600 group-hover:bg-indigo-700 transition-colors">
                <span>Resize Dimensions</span>
                <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Why Choose Section with H2 and H3s */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
          Key Advantages of Our In-Browser Image Size Reducer
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Zap className="w-4 h-4 text-indigo-500" />
              <span>Instant Client-Side Canvas Processing</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Experience instant image compression without server lag or queue delays. High-performance HTML5 Canvas processes gigabyte payloads locally in milliseconds.
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Layers className="w-4 h-4 text-amber-500" />
              <span>Batch Compression &amp; Direct Downloads</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Drop multiple photos simultaneously and compress them all to your desired kilobyte threshold with a single click. Download all images directly to your device.
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Maximize2 className="w-4 h-4 text-emerald-500" />
              <span>Multi-Format Transcoding (HEIC/PNG/WebP/JPG)</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Automatically convert iPhone Apple HEIC, PNG screenshots, and Google WebP formats into standard JPEG binaries required by portal validators.
            </p>
          </div>
        </div>
      </div>

      {/* FAQs Section with H2 and H3s */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-indigo-500" />
          <span>Frequently Asked Questions About Kilobyte &amp; Dimension Image Resizing</span>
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
