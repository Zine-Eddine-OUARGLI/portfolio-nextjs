import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  return (
    <section className="text-center space-y-6">
      <Image
        src="/mypic.jpg"
        alt="Profile picture"
        width={300}
        height={300}
        className="rounded-full mx-auto"
      />
      <h1 className="text-4xl font-bold">Hi, I&apos;m Zine Eddine</h1>
      <p className="text-lg text-gray-400 max-w-xl mx-auto">
        I&apos;m a full stack developer passionate about building fast,
        interactive web apps using Next.js, React, and modern JavaScript.
      </p>

      <div className="flex justify-center gap-4 mt-8">
        <Link href="/projects" className="btn-primary">
          View Projects
        </Link>
        <Link href="/contact" className="btn-secondary">
          Contact Me
        </Link>
      </div>
    </section>
  );
}
