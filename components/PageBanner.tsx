/** Dark title banner used at the top of every inner page. */
export default function PageBanner({ title }: { title: string }) {
  return (
    <section className="page-banner">
      <div className="page-banner-overlay" />
      <h1 className="page-banner-title">{title}</h1>
    </section>
  );
}
