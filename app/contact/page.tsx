import { Mail, GithubIcon, Linkedin } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";

export default function ContactPage() {
  return (
    <div className="space-y-6">
      <SectionTitle title="Get In Touch" />

      <p className="text-gray-400">
        I&apos;d love to connect! You can reach me through any of the platforms
        below:
      </p>

      <ul className="flex flex-col sm:flex-row gap-6 mt-6">
        <li className="flex items-center gap-3">
          <Mail className="w-6 h-6 text-gray-400" />
          <a
            href="mailto:zinou.ouargli@gmail.com"
            className="hover:underline text-blue-600"
          >
            zinou.ouargli@gmail.com
          </a>
        </li>

        <li className="flex items-center gap-3">
          <GithubIcon className="w-6 h-6 text-gray-400" />
          <a
            href="https://github.com/Zine-Eddine-OUARGLI"
            target="_blank"
            className="hover:underline"
          >
            Zine-Eddine-OUARGLI
          </a>
        </li>

        <li className="flex items-center gap-3">
          <Linkedin className="w-6 h-6 text-gray-400" />
          <a
            href="https://www.linkedin.com/in/zine-eddine-ouargli/"
            target="_blank"
            className="hover:underline"
          >
            Zine Eddine OUARGLI
          </a>
        </li>
      </ul>
    </div>
  );
}
