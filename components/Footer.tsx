import { cacheLife } from "next/cache";

async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export default async function Footer() {
  const year = await getCurrentYear();
  return (
    <footer className="mt-5 border-t border-line">
      <div className="block px-5 pt-8 pb-10 text-center font-mono text-[12.5px] text-faint">
        © {year} 幻天 · huan-tian.com
      </div>
    </footer>
  );
}
