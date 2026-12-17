/** Phone numbers as tap-to-call links, separated by commas. */
export default function PhoneLinks({ phones, fallback }: { phones: string[]; fallback: string }) {
  if (!phones.length) return <>{fallback}</>;
  return (
    <>
      {phones.map((phone, index) => (
        <span key={phone}>
          {index ? ', ' : ''}
          <a href={`tel:+88${phone.replace(/\D/g, '')}`} className="whitespace-nowrap underline-offset-4 hover:text-emerald hover:underline">{phone}</a>
        </span>
      ))}
    </>
  );
}
