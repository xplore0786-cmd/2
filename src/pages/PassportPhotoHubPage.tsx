import React from 'react';
import { getPresetsByCategory } from '../presets';
import { 
  Globe, 
  ArrowRight, 
  ShieldCheck, 
  CreditCard,
  CheckCircle2,
  HelpCircle,
  FileCheck,
  Zap
} from 'lucide-react';

interface PassportPhotoHubPageProps {
  onNavigate: (route: string) => void;
}

export const PassportPhotoHubPage: React.FC<PassportPhotoHubPageProps> = ({ onNavigate }) => {
  const passportPresets = getPresetsByCategory('passport-id');

  const faqs = [
    {
      question: 'What are the official dimensions of an Indian passport photo?',
      answer: 'The Ministry of External Affairs mandates a physical size of 35 mm x 45 mm (3.5 cm x 4.5 cm). In digital pixels at 300 DPI, this corresponds to exactly 413 pixels wide by 531 pixels tall with a plain white or light off-white background.'
    },
    {
      question: 'What is the required face coverage ratio for biometric passport photos?',
      answer: 'According to International Civil Aviation Organization (ICAO Doc 9303) standards, the candidate face (from the bottom of the chin to the crown of the head) must cover between 70% and 80% of the vertical photo height.'
    },
    {
      question: 'Are eyeglasses allowed in US visa and passport photos?',
      answer: 'No. The US Department of State strictly prohibits eyeglasses in visa (DS-160) and passport photographs to eliminate flash reflections and obscurement of eye biometric markers.'
    },
    {
      question: 'Can I upload a smartphone portrait directly to Passport Seva or VFS Global?',
      answer: 'Yes, provided the image is centered, well-lit without shadows, captured against a clean white background, and formatted into the exact pixel resolution and kilobyte constraints required by the respective agency.'
    }
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-12 py-6 sm:py-10">
      
      {/* Header with High-Intent H1 and SEO Keywords */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 text-xs font-bold">
          <Globe className="w-3.5 h-3.5" />
          <span>Biometric Travel &amp; Identity Standards</span>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
          Passport Photo, Visa &amp; ID Card Resizer Online (35x45mm, 2x2 Inch, Voter ID EPIC, PAN)
        </h1>

        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          Format digital photos and signatures to official biometric specifications for Indian Passports (35x45 mm), Passport Seva portal, US Visas (2x2 inch, 600x600 px), Schengen visas, UK visas, Voter ID (EPIC), PAN Card, Aadhaar, and State Driving Licences (Sarathi). 100% free, private in-browser tool with zero server uploads.
        </p>
      </div>

      {/* Structured SEO Guide with H2 and H3s */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed space-y-6 shadow-sm">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-3">
            Official Biometric Photo Standards for Passports, Visas &amp; National ID Cards
          </h2>
          <p>
            Official biometric travel and citizenship identification documents—such as national passports, consular tourist and business visas, Permanent Account Number (PAN) cards, Aadhaar cards, Voter ID (EPIC) cards, and state driving licences—must adhere rigorously to international biometric standards codified by the International Civil Aviation Organization (ICAO Doc 9303). Modern automated border inspection gates (e-Gates), high-throughput airport biometric scanners, and diplomatic consular review systems rely heavily on automated facial recognition software to match live traveler geometry against digital photos stored in microchips and government databases.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 space-y-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <Globe className="w-4 h-4 text-indigo-500" />
              <span>Indian Passport (35 x 45 mm)</span>
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              MEA Passport Seva requires <strong>35 mm x 45 mm</strong> (413 x 531 px at 300 DPI). The applicant's face must occupy <strong>70% – 80%</strong> of the frame against a clean white background.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 space-y-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <CreditCard className="w-4 h-4 text-amber-500" />
              <span>US Visa (2 x 2 Inch Square)</span>
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              US Department of State DS-160 mandates a <strong>2 x 2 inch (600 x 600 px)</strong> square under 240 KB. Eyeglasses, headphones, and decorative headwear are strictly forbidden.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 space-y-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span>Voter ID &amp; PAN Card</span>
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Voter ID (EPIC portal) accepts <strong>3.5 x 4.5 cm under 50KB</strong>, and NSDL/UTIITSL PAN cards require <strong>213 x 213 px (300 DPI) under 50KB</strong> and signature under 20KB.
            </p>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
            How to Create Biometric Compliant Passport Photos on Mobile Without a Studio
          </h3>
          <ol className="list-decimal list-inside space-y-2 text-sm text-slate-600 dark:text-slate-400 pl-1">
            <li><strong>Capture Against a Light Wall:</strong> Stand 2-3 feet in front of a smooth white or light grey wall facing a natural light source (e.g. opposite a window) to eliminate harsh neck and cheek shadows.</li>
            <li><strong>Neutral Expression &amp; Direct Eye Contact:</strong> Keep both eyes open, mouth closed with a neutral expression, and look straight into the camera lens with ears fully uncovered.</li>
            <li><strong>Upload to FreeImageResize:</strong> Select your specific passport or visa preset below. Our tool auto-calibrates the 70–80% face framing, enforces the correct aspect ratio, and exports compliant JPEG files under mandated kilobyte limits.</li>
          </ol>
        </div>

        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
            Critical ICAO Rules: Background Color, Facial Proportion &amp; Lighting Standards
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            Biometric scanning gates flag images with poor contrast, uneven lighting, or tilted posture. FreeImageResize automatically ensures your photos conform to International Civil Aviation Organization (ICAO Doc 9303) rules, keeping digital artifacts to zero and guaranteeing acceptance at VFS Global, Passport Seva Kendras, and international consulates.
          </p>
        </div>
      </div>

      {/* Grid of ALL Passport & ID Tools with plain <a href> */}
      <div className="space-y-4">
        <div className="border-b border-slate-200 dark:border-slate-800 pb-2">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-indigo-500" />
            <span>Select Your Passport, Visa or ID Document Tool</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Browse our dedicated biometric presets to crop, convert, and format photos and signatures for international travel and official identity cards.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {passportPresets.map((preset) => (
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
                  <span className="text-[10px] text-slate-400 font-semibold">
                    {preset.items[0]?.dimensionCm || preset.items[0]?.aspectRatio || 'Standard'}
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
                      {item.label.split('(')[0].trim()}: {item.maxKB ? `≤${item.maxKB}KB` : 'Auto'}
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
          Why Choose FreeImageResize for Passport &amp; Biometric Photo Formatting
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-indigo-500" />
              <span>Guaranteed Biometric Compliance</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Every preset is configured strictly according to official embassy and government portal mandates, ensuring high acceptance rates at Passport Seva Kendras, VFS Global, and online visa portals.
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-500" />
              <span>300 DPI Print-Ready Resolution</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Converts physical millimeter and centimeter specifications to exact 300 DPI digital pixel values (e.g. 413x531 px for Indian Passports) for ultra-sharp physical printing and online upload.
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span>Total Client-Side Privacy</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Biometric photographs contain sensitive facial landmark data. Our 100% in-browser processing guarantees that your personal photos never leave your device or get stored in the cloud.
            </p>
          </div>
        </div>
      </div>

      {/* FAQs Section with H2 and H3s */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-indigo-500" />
          <span>Frequently Asked Questions About Passport, Visa &amp; Identity Card Photo Resizing</span>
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
