import Image from "next/image";
import Link from "next/link";
import { mainNav } from "@/lib/nav";
import { formatPhone, site, telHref } from "@/lib/site";
import { defaultWhatsappMessage, whatsappUrl } from "@/lib/whatsapp";
import { CallButton, WhatsAppButton } from "@/components/ui/cta";
import { DesktopNav, MobileNav } from "./NavMenu";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-white">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[70] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="shrink-0" aria-label={`${site.name} home`}>
          <Image
            src={site.logo}
            alt={`${site.name} logo`}
            width={655}
            height={286}
            priority
            sizes="128px"
            className="h-12 w-auto sm:h-[3.25rem]"
          />
        </Link>

        <DesktopNav items={mainNav} />

        <div className="flex items-center gap-2">
          {/* Mobile users get call/WhatsApp from the fixed bottom bar instead */}
          <div className="hidden md:block">
            <CallButton size="sm" track={{ location: "header" }}>
              {formatPhone()}
            </CallButton>
          </div>
          <div className="hidden md:block">
            <WhatsAppButton size="sm" message={defaultWhatsappMessage} track={{ location: "header" }}>
              WhatsApp
            </WhatsAppButton>
          </div>
          <MobileNav
            items={mainNav}
            telHref={telHref()}
            phoneLabel={formatPhone()}
            whatsappHref={whatsappUrl(defaultWhatsappMessage)}
          />
        </div>
      </div>
    </header>
  );
}
