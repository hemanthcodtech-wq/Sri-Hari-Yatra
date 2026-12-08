import { Link } from 'react-router-dom';
import SEO from '../components/common/SEO';

export default function NotFound() {
  return (
    <>
      <SEO title="Page Not Found" canonicalPath="/404" />
      <section className="py-28 text-center bg-white px-4">
        <span className="font-serif text-6xl font-bold text-[#D4A017]">404</span>
        <h1 className="mt-4 font-serif text-3xl font-bold text-[#06283D]">Page Not Found</h1>
        <p className="mt-3 text-sm text-[#64748B] max-w-md mx-auto">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link
          to="/"
          className="mt-7 inline-block px-7 py-3 rounded-full bg-[#06283D] text-[#F3D477] font-semibold text-sm"
        >
          Return to Home
        </Link>
      </section>
    </>
  );
}
