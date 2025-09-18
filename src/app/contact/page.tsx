import PageContainer from '../../components/PageContainer';
import UISection from '../../components/UISection';
import UICard from '../../components/UICard';
import UIButton from '../../components/UIButton';

export default function ContactPage() {
  return (
    <PageContainer>
      <UISection title="Contact Us">
        <div className="max-w-2xl mx-auto text-center">
          <p className="mb-6 text-lg text-[var(--brand-light)]">We'd love to hear from you! Reach out or visit us at our store for personalized service and expert advice.</p>

          <div className="w-full flex flex-col gap-3 mb-6">
            <UICard className="bg-[var(--accent)] text-[var(--brand)] font-semibold">Shop Name: <span className="text-[var(--brand-gold)]">Sachdeva Opticals</span></UICard>
            <UICard className="bg-[var(--accent)] text-[var(--brand)] font-semibold">Since: <span className="text-[var(--brand-gold)]">1989</span></UICard>
            <UICard className="bg-[var(--accent)] text-[var(--brand)] font-semibold">Address: <span className="text-[var(--brand-gold)]">s.g.a.d complex, Rudrapur, Uttarakhand</span></UICard>
            <UICard className="bg-[var(--accent)] text-[var(--brand)] font-semibold">Phone: <a href="tel:9927375074" className="text-[var(--brand-gold)] underline">9927375074</a></UICard>
            <UICard className="bg-[var(--accent)] text-[var(--brand)] font-semibold">Email: <a href="mailto:sachdevaopticals2368@gmail.com" className="text-[var(--brand-gold)] underline">sachdevaopticals2368@gmail.com</a></UICard>
          </div>

          <div className="flex flex-wrap gap-4 mb-6 justify-center">
            <a href="https://www.instagram.com/sachdevaopticals/" target="_blank" rel="noopener noreferrer" className="text-[var(--brand-light)] font-bold underline">Instagram</a>
            <a href="https://share.google/cDIwaRhpLPTZwde7s" target="_blank" rel="noopener noreferrer" className="text-[var(--brand-light)] font-bold underline">Google Page</a>
            <a href="https://www.google.com/maps/dir//Sachdeva+Opticals,+shop+no.+2,+SGAD+COMPLEX,+Rudrapur,+Uttarakhand+263153,+India/@28.9813509,79.3166066,12z/data=!4m8!4m7!1m0!1m5!1m1!1s0x39a07fe96f60e411:0x79d4e536b26e8f7a!2m2!1d79.399008!2d28.981376?entry=ttu&g_ep=EgoyMDI1MDkxNC4wIKXMDSoASAFQAw%3D%3D" target="_blank" rel="noopener noreferrer" className="text-[var(--brand-light)] font-bold underline">Google Maps</a>
            <a href="https://wa.me/919927375074" target="_blank" rel="noopener noreferrer" className="text-[var(--brand-light)] font-bold underline">WhatsApp</a>
          </div>

          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14138.96407396413!2d79.3166066!3d28.9813509!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39a07fe96f60e411%3A0x79d4e536b26e8f7a!2sSachdeva%20Opticals!5e0!3m2!1sen!2sin!4v1694952000000!5m2!1sen!2sin"
            width="100%"
            height="250"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="rounded-2xl shadow-xl border-2 border-[var(--brand-gold)]"
            title="Sachdeva Opticals Map"
          ></iframe>
        </div>
      </UISection>
    </PageContainer>
  );
}