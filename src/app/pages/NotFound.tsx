import { Link } from 'react-router';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center">
      <p className="text-slate-300" style={{ fontSize: '5rem', fontWeight: 700 }}>404</p>
      <h1 className="text-slate-800 mb-3" style={{ fontSize: '1.5rem', fontWeight: 700 }}>Page not found</h1>
      <p className="text-slate-500 mb-8" style={{ fontSize: '0.9rem' }}>
        The page you're looking for doesn't exist.
      </p>
      <Link
        to="/"
        className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-900 text-white rounded-xl hover:bg-blue-800 transition-colors"
        style={{ fontWeight: 500 }}
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Home
      </Link>
    </div>
  );
}
