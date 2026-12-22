const terms = [
  ["Accounts", "Give correct information and keep your password private."],
  ["Listings", "Describe the real condition of your item. Illegal, stolen or fake goods are not allowed."],
  ["Orders", "Sellers ship paid orders. Buyers confirm once the item arrives."],
  ["Moderation", "Admins may reject listings or ban accounts that break these terms."],
];

const TermsPage = () => (
  <div className="mx-auto max-w-3xl px-4 py-14">
    <h1 className="text-4xl font-bold">Terms of use</h1>
    {terms.map(([title, text]) => (
      <section key={title} className="mt-6">
        <h2 className="text-2xl font-bold">{title}</h2>
        <p className="mt-1 text-muted">{text}</p>
      </section>
    ))}
  </div>
);

export default TermsPage;
