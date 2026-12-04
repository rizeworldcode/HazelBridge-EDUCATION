import FloatingActions from '../components/FloatingActions/FloatingActions';
import Footer from '../components/Footer/Footer';
import Navbar from '../components/Navbar/Navbar';
import PageHero from '../components/PageHero/PageHero';
import Faq from '../sections/Faq/Faq';
import {
  InvestmentApartSection,
  InvestmentOfferingsSplit,
  InvestmentSupportContactSection,
  InvestmentTestimonialsSection,
  InvestmentToolsSection,
} from '../sections/InvestmentBanking/InvestmentBanking';
import {
  INVESTMENT_BANKING_FAQ,
  INVESTMENT_BANKING_HERO,
} from '../data/investmentBankingData';

/**
 * Complete Investment Banking programme page combining Eduvera architectural layouts
 * with user-supplied offerings, course features, highlights, tools, testimonials, FAQ, and inquiry form.
 */
export default function InvestmentBankingPage() {
  return (
    <div id="top">
      <Navbar />
      <main>
        <PageHero
          eyebrow={INVESTMENT_BANKING_HERO.eyebrow}
          title={INVESTMENT_BANKING_HERO.title}
          subtitle={INVESTMENT_BANKING_HERO.subtitle}
          badge={INVESTMENT_BANKING_HERO.badge}
        />
        <InvestmentOfferingsSplit />
        <InvestmentApartSection />
        <InvestmentToolsSection />
        <InvestmentTestimonialsSection />
        <Faq
          eyebrow="FAQ"
          title="Got Questions? We’ve Got Answers"
          subtitle="Have questions or need guidance? Reach out to us and our team will help you choose the right path and take the next step with confidence."
          items={INVESTMENT_BANKING_FAQ}
        />
        <InvestmentSupportContactSection />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
