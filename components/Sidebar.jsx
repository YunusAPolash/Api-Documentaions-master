import Link from "next/link";

export default function Sidebar({ docs }) {
  const roots = docs.filter((doc) => !doc.parent);
  console.log(roots);

  const nonRoots = Object.groupBy(
    docs.filter((doc) => doc.parent),
    ({ parent }) => parent
  );
  console.log({ nonRoots });
  return (
    <div>
      <nav className="hidden lg:mt-10 lg:block">
        <ul className="border-l border-transparent">
          {roots.map((rootNodes) => (
            <li key={rootNodes.id} className="relative">
              <Link
                href={`/docs/${rootNodes.id}`}
                className="flex justify-between gap-2 py-1 pl-4 pr-3 text-sm text-zinc-900 transition dark:text-white"
              >
                <span className="truncate">{rootNodes.title}</span>
              </Link>
              {nonRoots[rootNodes.id] && (
                <ul>
                  {nonRoots[rootNodes.id].map((subRoot) => (
                    <li key={subRoot.id}>
                      <Link
                        className="flex justify-between gap-2 py-1 pl-4 pr-3 text-sm text-zinc-900 transition dark:text-white"
                        href={`/docs/${rootNodes.id}/${subRoot.id}`}
                      >
                        {" "}
                        {subRoot.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
