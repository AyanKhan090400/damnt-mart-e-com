import Link from "next/link";

const shopLinks = [
  { href: "/", label: "Home" },
  { href: "/pricing", label: "Pricing" },
];

const supportLinks = [
  { href: "/contact", label: "Contact" },
  { href: "/login", label: "Login" },
  { href: "/signup", label: "Sign up" },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-black/5 bg-white">
      <div className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-zinc-900/[0.06] via-transparent to-indigo-600/[0.05]"
          aria-hidden
        />
        <div className="relative mx-auto max-w-6xl px-4 py-12 md:py-14">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <div className="lg:col-span-1">
              <Link
                href="/"
                className="text-lg font-semibold tracking-tight text-zinc-900 hover:text-zinc-700"
              >
                DamndMart
              </Link>
              <p className="mt-3 max-w-xs text-sm leading-6 text-zinc-600">
                A fast, responsive storefront demo with Firebase auth and a polished cart
                experience.
              </p>
              <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-black/10 bg-zinc-50 px-3 py-1.5 text-xs font-medium text-zinc-700">
                <span aria-hidden>⚡</span>
                <span>Next.js · Tailwind · Firebase</span>
              </div>
            </div>

            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Shop
              </div>
              <ul className="mt-4 flex flex-col gap-3">
                {shopLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm font-medium text-zinc-700 hover:text-zinc-900"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Account
              </div>
              <ul className="mt-4 flex flex-col gap-3">
                {supportLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm font-medium text-zinc-700 hover:text-zinc-900"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/account"
                    className="text-sm font-medium text-zinc-700 hover:text-zinc-900"
                  >
                    My account
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Privacy
              </div>
              <p className="mt-4 text-sm leading-6 text-zinc-600">
                Your email is used only for personalization. It can be stored encrypted in
                localStorage on this device—review the account page for details.
              </p>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-4 border-t border-black/5 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-zinc-600">
              © {new Date().getFullYear()} DamndMart. Demo project—not a real store.
            </p>
            <p className="text-xs text-zinc-500">
              No payment processing in this demo; checkout routes to pricing for illustration.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
