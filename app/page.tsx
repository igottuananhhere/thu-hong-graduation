import HeroSection from './components/HeroSection'
import InvitationSection from './components/InvitationSection'
import ThankYouSection from './components/ThankYouSection'
import DecoSection from './components/DecoSection'
import FooterSection from './components/FooterSection'
import MusicPlayer from './components/MusicPlayer'
import DotsNav from './components/DotsNav'

export default function Home() {
  return (
    <main>
      <HeroSection />
      <InvitationSection />
      <ThankYouSection />
      <DecoSection />
      <FooterSection />
      <DotsNav />
      <MusicPlayer />
    </main>
  )
}
