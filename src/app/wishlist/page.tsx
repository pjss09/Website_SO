import PageContainer from '../../components/PageContainer';
import UICard from '../../components/UICard';
import UIButton from '../../components/UIButton';
import UISection from '../../components/UISection';

export default function WishlistPage() {
  return (
    <PageContainer>
      <UISection title="Your Wishlist">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {[1,2,3].map((i)=> (
            <UICard key={i}>
              <div className="mb-3 font-bold">Stylish Frame #{i}</div>
              <div className="text-sm text-[var(--brand-light)] mb-4">Popular frame with UV protection.</div>
              <div className="flex gap-2">
                <UIButton>Move to Cart</UIButton>
                <UIButton variant="ghost">Remove</UIButton>
              </div>
            </UICard>
          ))}
        </div>
      </UISection>
    </PageContainer>
  );
}
