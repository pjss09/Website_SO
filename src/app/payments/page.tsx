import PageContainer from '../../components/PageContainer';
import UICard from '../../components/UICard';
import UIButton from '../../components/UIButton';
import UISection from '../../components/UISection';

export default function PaymentsPage() {
  return (
    <PageContainer>
      <UISection title="Payments">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <UICard>
            <h3 className="text-lg font-bold mb-3 text-[var(--brand)]">Pay via UPI</h3>
            <p className="mb-4 text-sm text-[var(--brand-light)]">Quick and secure payments via UPI.</p>
            <UIButton onClick={() => alert('UPI flow (demo)')}>Pay with UPI</UIButton>
          </UICard>
          <UICard>
            <h3 className="text-lg font-bold mb-3 text-[var(--brand)]">Pay via Card</h3>
            <p className="mb-4 text-sm text-[var(--brand-light)]">We accept Visa, Mastercard, and Rupay.</p>
            <UIButton onClick={() => alert('Card checkout (demo)')}>Pay with Card</UIButton>
          </UICard>
          <UICard>
            <h3 className="text-lg font-bold mb-3 text-[var(--brand)]">Cash on Delivery</h3>
            <p className="mb-4 text-sm text-[var(--brand-light)]">Pay at the shop when you collect your order.</p>
            <UIButton variant="outline" onClick={() => alert('COD selected (demo)')}>Select COD</UIButton>
          </UICard>
        </div>
      </UISection>
    </PageContainer>
  );
}
