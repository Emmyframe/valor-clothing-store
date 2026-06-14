import { siteConfig } from "@/data/mock";

export default function AnnouncementBar() {
  return (
    <div className="bg-stone-900 px-4 py-2.5 text-center text-xs font-medium tracking-wide text-white">
      {siteConfig.announcement}
    </div>
  );
}
