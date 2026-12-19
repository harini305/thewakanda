import Link from 'next/link';
export default function NotFound() {
  return (
    <main className="nf">
      <img src="/img/logo.png" alt="thewakanda Ubud" width="136" height="122" />
      <h1>This path leads back to the paddies</h1>
      <p>The page you were looking for has moved. Everything about thewakanda Ubud now lives on one page.</p>
      <Link className="btn" href="/" prefetch={false}>Back to thewakanda</Link>
    </main>
  );
}
