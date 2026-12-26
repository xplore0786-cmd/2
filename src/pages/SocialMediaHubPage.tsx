import React from 'react';
import { getPresetsByCategory } from '../presets';
import { 
  Share2, 
  ArrowRight, 
  HelpCircle,
  FileCheck
} from 'lucide-react';

interface SocialMediaHubPageProps {
  onNavigate: (route: string) => void;
}

export const SocialMediaHubPage: React.FC<SocialMediaHubPageProps> = ({ onNavigate }) => {
  const socialPresets = getPresetsByCategory('social');

  const faqs = [
    {
      question: 'What is the best image resolution for Instagram posts in 2026?',
      answer: 'The optimal resolution for standard square Instagram feed posts is 1080 x 1080 pixels (1:1 aspect ratio). For vertical portrait posts that maximize mobile screen real estate, use 1080 x 1350 pixels (4:5 ratio). For Stories and Reels covers, use 1080 x 1920 pixels (9:16 ratio).'
    },
    {
      question: 'Why does YouTube reject thumbnail uploads over 2MB?',
      answer: 'YouTube Studio imposes a strict 2 MB maximum file limit for custom video thumbnails, alongside a 1280 x 720 pixel resolution requirement (minimum width of 640 pixels). If your PNG or JPG file exceeds 2048 KB, the creator upload dialog fails. Our YouTube preset automatically compresses the file beneath 2MB while keeping text and graphics crisp.'
    },
    {
      question: 'How can I make a full-size picture fit WhatsApp DP without cropping?',
      answer: 'WhatsApp profile pictures demand a 1:1 square crop. To display rectangular portrait or landscape photos as your DP without cutting off heads or backgrounds, use our WhatsApp DP preset. It adds complementary neutral padding to create a perfect square frame without cropping any part of your original photograph.'
    },
    {
      question: 'What are the recommended dimensions for LinkedIn company banners and profile pictures?',
      answer: 'LinkedIn personal profile banners require 1584 x 396 pixels (4:1 aspect ratio), while company page banners require 1128 x 191 pixels. Profile pictures should be formatted at 400 x 400 pixels under 8 MB.'
    }
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-12 py-6 sm:py-10">
      
      {/* Header with High-Intent H1 and SEO Keywords */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 text-xs font-bold">
          <Share2 className="w-3.5 h-3.5" />
          <span>Social Media Dimension Presets</span>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
          Social Media Image Resizer &amp; Optimizer (Instagram 1080x1080, YouTube Thumbnail 1280x720, WhatsApp DP)
        </h1>

        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          Optimize, crop, and format your graphics for Instagram feed posts (1080x1080) and stories (1080x1920), YouTube custom video thumbnails (1280x720 under 2MB), full WhatsApp profile pictures (DP) without cropping, Facebook covers, LinkedIn banners, and X headers. 100% free with no watermarks or server uploads.
        </p>
      </div>

      {/* Structured SEO Guide with H2 and H3s */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed space-y-6 shadow-sm">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-3">
            Master Social Media Image Dimensions for Maximum Engagement and Reach
          </h2>
          <p>
            In the modern social media ecosystem, visual content is the primary driver of digital engagement, brand perception, and click-through performance across platforms like Instagram, YouTube, WhatsApp, Facebook, LinkedIn, and X (formerly Twitter). However, each social platform employs distinct compression algorithms, viewport aspect ratios, and strict file weight restrictions that can severely degrade the visual quality of unoptimized photos.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 space-y-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <Share2 className="w-4 h-4 text-indigo-500" />
              <span>Instagram Posts &amp; Stories</span>
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Optimal square posts: <strong>1080 x 1080 px (1:1)</strong>; vertical portraits: <strong>1080 x 1350 px (4:5)</strong>; and full-screen vertical stories/reels: <strong>1080 x 1920 px (9:16)</strong>.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 space-y-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <FileCheck className="w-4 h-4 text-rose-500" />
              <span>YouTube Thumbnails (&lt;2MB)</span>
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              YouTube Studio strictly enforces <strong>1280 x 720 px (16:9)</strong> capped under <strong>2 MB (2048 KB)</strong>. Our preset automatically downsamples below 2MB while keeping text sharp.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 space-y-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <Share2 className="w-4 h-4 text-emerald-500" />
              <span>WhatsApp DP (No Crop)</span>
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              WhatsApp profile pictures require a <strong>1:1 square</strong>. Our smart resizer pads rectangular photos so your entire portrait fits into the circular frame without cutting off faces.
            </p>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
            How to Avoid Compression Blur on Instagram, YouTube, and WhatsApp
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            When you upload an oversized image to social networks, their internal transcoding algorithms aggressively crush file weight, introducing muddy color banding and fuzzy typography. By pre-formatting your media to exact native pixel dimensions (such as 1080px width for Instagram and 1280x720px for YouTube), you prevent server-side downsampling and ensure crisp presentation on all screen sizes.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
            Square Padding for WhatsApp Profile Pictures (DP) Without Cropping
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            WhatsApp automatically requires users to crop vertical portraits or horizontal group photos into a square frame. Our WhatsApp DP tool automatically centers your original photo on an aesthetically matched square canvas, preserving your complete image from edge to edge with zero lost content.
          </p>
        </div>
      </div>

      {/* Grid of ALL Social Media Tools via plain <a href> */}
      <div className="space-y-4">
        <div className="border-b border-slate-200 dark:border-slate-800 pb-2">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <FileCheck className="w-5 h-5 text-indigo-500" />
            <span>Select Your Social Media Platform Preset</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Browse our dedicated presets to format, crop, and compress graphics for any social network.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {socialPresets.map((preset) => (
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
                    {preset.items[0]?.aspectRatio || 'Custom'}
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
                      {item.label}: {item.widthPx ? `${item.widthPx}x${item.heightPx}px` : 'Adaptive'}
                    </span>
                  ))}
                </div>
              </div>

              <div className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-indigo-600 group-hover:bg-indigo-700 transition-colors shadow-xs">
                <span>Format Image</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Why Choose Section with H2 and H3s */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
          Why Content Creators &amp; Marketers Use FreeImageResize
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Share2 className="w-4 h-4 text-indigo-500" />
              <span>Pixel-Perfect Aspect Ratio Presets</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Eliminate guesswork with exact dimension presets for Instagram (1:1 &amp; 4:5), YouTube (16:9), WhatsApp (1:1), LinkedIn (4:1), Facebook covers, and X banners.
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <FileCheck className="w-4 h-4 text-amber-500" />
              <span>Zero Watermarks &amp; 100% Free</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Export high-resolution assets without invasive watermarks, sign-up requirements, or hidden subscription paywalls. Enjoy unlimited exports for all personal and commercial projects.
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Share2 className="w-4 h-4 text-emerald-500" />
              <span>Private Client-Side Processing</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Your unreleased graphics, campaign thumbnails, and personal photos remain completely secure on your machine with 100% in-browser HTML5 processing.
            </p>
          </div>
        </div>
      </div>

      {/* FAQs Section with H2 and H3s */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-indigo-500" />
          <span>Frequently Asked Questions About Social Media Dimensions &amp; Compression</span>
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
