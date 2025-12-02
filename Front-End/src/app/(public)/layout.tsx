import { Header } from '@/components/landing/Header';
import { Footer } from '@/components/landing/Footer';
import SocialSidebar from '@/components/social-sidebar';
import { ScrollToTop } from '@/components/ScrollToTop';

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <SocialSidebar />
      <main className="flex-1">{children}</main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}
