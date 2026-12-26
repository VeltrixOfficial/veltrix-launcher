import Link from "next/link";
import { Landscape } from "@/components/PixelArt";

export default function NotFound() {
  return (
    <section className="hero">
      <Landscape className="hero-bg" />
      <div className="wrap relative pb-64 pt-20 text-center">
        <p className="pixel accent text-8xl">404</p>
        <h1 className="pixel mt-3 text-3xl">Этот блок ещё не поставлен</h1>
        <p className="lead mt-3">Такой страницы нет.</p>
        <Link href="/" className="btn btn-primary mt-8">На главную</Link>
      </div>
    </section>
  );
}
