import PageContainer from '../../components/PageContainer';
import UICard from '../../components/UICard';
import UIButton from '../../components/UIButton';
import UISection from '../../components/UISection';
import { useState } from 'react';

export default function BookingsPage(){
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');

  return (
    <PageContainer>
      <UISection title="Book an Appointment">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <UICard>
            <form className="space-y-4" onSubmit={(e)=>{e.preventDefault(); alert('Appointment requested — we will call to confirm.');}}>
              <div>
                <label className="block text-sm mb-1">Full name</label>
                <input value={name} onChange={(e)=>setName(e.target.value)} className="w-full border border-gray-200 rounded px-3 py-2" placeholder="Your full name" />
              </div>
              <div>
                <label className="block text-sm mb-1">Phone</label>
                <input value={phone} onChange={(e)=>setPhone(e.target.value)} className="w-full border border-gray-200 rounded px-3 py-2" placeholder="Mobile number" />
              </div>
              <div>
                <label className="block text-sm mb-1">Preferred date & time</label>
                <input value={date} onChange={(e)=>setDate(e.target.value)} type="datetime-local" className="w-full border border-gray-200 rounded px-3 py-2" />
              </div>
              <div className="flex gap-2">
                <UIButton type="submit">Request Appointment</UIButton>
                <UIButton variant="ghost" onClick={()=>{setName(''); setPhone(''); setDate('');}}>Clear</UIButton>
              </div>
            </form>
          </UICard>

          <UICard>
            <h3 className="font-semibold mb-2">Visit us</h3>
            <p className="text-sm text-[var(--brand-light)]">Sachdeva Opticals<br/>123 High Street<br/>Open Mon - Sat 10:00 - 19:00</p>
            <div className="mt-4">
              <UIButton variant="outline">Call: +91-12345-67890</UIButton>
            </div>
          </UICard>
        </div>
      </UISection>
    </PageContainer>
  );
}
