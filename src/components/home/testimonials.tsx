interface Testimonial { _id: string; name: string; rating: number; comment: string }

const Testimonials = async () => {
  let items: Testimonial[] = [];
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/account/testimonials`, { next: { revalidate: 60 } });
    if (res.ok) items = (await res.json()).data;
  } catch {
    // The section simply stays hidden if reviews cannot load
  }
  if (items.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      <h2 className="text-3xl font-bold">What our community says</h2>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {items.map((item) => (
          <figure key={item._id} className="rounded-xl border border-line bg-white p-6">
            <p className="font-bold text-leaf">{item.rating} out of 5</p>
            <blockquote className="mt-2">{item.comment}</blockquote>
            <figcaption className="mt-4 text-muted">{item.name}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
