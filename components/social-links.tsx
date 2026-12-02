import SiFacebook from "@icons-pack/react-simple-icons/icons/SiFacebook"
import SiInstagram from "@icons-pack/react-simple-icons/icons/SiInstagram"
import SiSpotify from "@icons-pack/react-simple-icons/icons/SiSpotify"
import SiTiktok from "@icons-pack/react-simple-icons/icons/SiTiktok"
import SiX from "@icons-pack/react-simple-icons/icons/SiX"
import SiYoutube from "@icons-pack/react-simple-icons/icons/SiYoutube"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/nexdrak", Icon: SiInstagram },
  { label: "X", href: "https://x.com/nexdrak", Icon: SiX },
  { label: "YouTube", href: "https://www.youtube.com/@nexdrak", Icon: SiYoutube },
  { label: "Spotify", href: "https://open.spotify.com/artist/1DRRpAYf6HmdFkLLPXeMEx", Icon: SiSpotify },
  { label: "Facebook", href: "https://www.facebook.com/TheNexDrak", Icon: SiFacebook },
  { label: "TikTok", href: "https://www.tiktok.com/@nexdrakofficial", Icon: SiTiktok },
]

export default function SocialLinks({ iconOnly = false }: { iconOnly?: boolean }) {
  return (
    <div className="flex justify-center gap-4 flex-wrap">
      {socialLinks.map(({ label, href, Icon }) => (
        <Link
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          className={iconOnly ? "flex h-12 w-12 items-center justify-center text-foreground/70 transition-colors hover:text-primary" : undefined}
        >
          {iconOnly ? (
            <Icon className="h-6 w-6" aria-hidden="true" />
          ) : (
            <Button variant="outline" size="lg" className="border-foreground/50 text-foreground hover:bg-foreground/10 dark:border-white/50 dark:text-white dark:hover:bg-white/20 transition-colors" asChild>
              <span>
                <Icon className="h-5 w-5 mr-2" aria-hidden="true" />
                {label}
              </span>
            </Button>
          )}
        </Link>
      ))}
    </div>
  )
}