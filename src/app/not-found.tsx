import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap section pt-[calc(var(--header-h)+6rem)] text-center">
      <p className="t-eyebrow">Error 404</p>
      <h1 className="t-h1 mt-5">Esta página <span className="t-em">no existe.</span></h1>
      <p className="t-lead mx-auto mt-6">Puede que el enlace haya cambiado. Volvamos al inicio.</p>
      <Link href="/" className="btn btn-primary mt-10">Ir al inicio</Link>
    </section>
  );
}
