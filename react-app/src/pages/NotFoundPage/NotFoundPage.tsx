import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#101010] text-[#dadada] px-4">
      <h1 className="text-4xl font-bold text-[#00c781]">404</h1>
      <p className="mt-2 text-[#9f9f9f]">Page not found</p>
      <Link
        to="/"
        className="mt-6 px-4 py-2 rounded border-2 border-[#00c781] text-[#00c781] font-semibold hover:bg-[#00c781] hover:text-[#101010] transition-colors"
      >
        Back to home
      </Link>
    </div>
  )
}
