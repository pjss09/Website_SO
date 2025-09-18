import PageContainer from '../../components/PageContainer';
import UICard from '../../components/UICard';
import UIButton from '../../components/UIButton';
import UISection from '../../components/UISection';

export default function CheckoutPage() {
  return (
    <PageContainer>
      <UISection title="Checkout">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <UICard>
            <h3 className="text-xl font-bold mb-4 text-[var(--brand)]">Billing & Details</h3>
            <form className="flex flex-col gap-3" onSubmit={(e)=>{e.preventDefault(); alert('Proceeding to payment (demo).');}}>
              <input placeholder="Full name" className="border border-[var(--accent)] bg-transparent text-[var(--brand-light)] placeholder-[var(--brand-light)] px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-[var(--brand)]" />
              <input placeholder="Phone" className="border border-[var(--accent)] bg-transparent text-[var(--brand-light)] placeholder-[var(--brand-light)] px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-[var(--brand)]" />
              <input placeholder="Address" className="border border-[var(--accent)] bg-transparent text-[var(--brand-light)] placeholder-[var(--brand-light)] px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-[var(--brand)]" />
              <div className="mt-3">
                <UIButton type="submit">Proceed to Payment</UIButton>
              </div>
            </form>
          </UICard>
          <UICard>
            <h3 className="text-xl font-bold mb-4 text-[var(--brand)]">Order Summary</h3>
            <div className="space-y-3 text-[var(--brand-light)]">
              <div className="flex justify-between"><span>Frame - Classic</span><span className="font-medium text-[var(--brand)]">₹1,499</span></div>
              <div className="flex justify-between"><span>Lens - Single Vision</span><span className="font-medium text-[var(--brand)]">₹899</span></div>
              <hr className="border-[var(--accent)]/30" />
              <div className="flex justify-between font-extrabold text-[var(--brand-gold)]"><span>Total</span><span>₹2,398</span></div>
            </div>
          </UICard>
        </div>
      </UISection>
    </PageContainer>
  );
}
