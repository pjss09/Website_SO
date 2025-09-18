import PageContainer from '../../components/PageContainer';
import UISection from '../../components/UISection';
import UICard from '../../components/UICard';
import UIButton from '../../components/UIButton';

export default function AboutPage() {
  return (
    <PageContainer>
      <UISection title="About Sachdeva Opticals">
        <div className="max-w-2xl mx-auto text-center">
          <p className="mb-4 text-lg text-[var(--brand-light)]">Sachdeva Opticals is dedicated to providing quality eyewear, eye care services, and personalized attention to every customer. Our legacy is built on trust, expertise, and a passion for helping you see the world better.</p>
          <div className="w-full flex flex-col gap-3 mb-6">
            <UICard className="bg-[var(--accent)] text-[var(--brand)] font-semibold">Located at <span className="text-[var(--brand-gold)]">s.g.a.d complex, Rudrapur</span></UICard>
            <UICard className="bg-[var(--accent)] text-[var(--brand)] font-semibold">Serving the community for <span className="text-[var(--brand-gold)]">decades</span> with a wide range of frames, lenses, and sunglasses.</UICard>
          </div>
          <p className="mb-2 text-[var(--brand)] text-base">Visit us for expert advice, computerized eye testing, and the latest in eyewear fashion.</p>
          <div className="mt-6 flex flex-wrap gap-4 justify-center">
            <span className="inline-block bg-[var(--brand-gold)] text-[var(--brand)] font-bold px-4 py-2 rounded-full shadow">Quality Eyewear</span>
            <span className="inline-block bg-[var(--brand-gold)] text-[var(--brand)] font-bold px-4 py-2 rounded-full shadow">Personalized Service</span>
            <span className="inline-block bg-[var(--brand-gold)] text-[var(--brand)] font-bold px-4 py-2 rounded-full shadow">Trusted Since 1989</span>
          </div>
          <div className="mt-6">
            <UIButton onClick={() => window.open('/contact', '_self')}>Contact Us</UIButton>
          </div>
        </div>
      </UISection>
    </PageContainer>
  );
}