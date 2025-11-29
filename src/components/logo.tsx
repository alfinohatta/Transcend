import Link from "next/link";

export function Logo() {
  return (
    <Link href="#home" className="flex items-center gap-2" prefetch={false}>
      <div className="rounded-lg bg-primary/20 p-2">
         <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-6 w-6 text-primary"
          >
            <polyline points="16 18 22 12 16 6" />
            <polyline points="8 6 2 12 8 18" />
          </svg>
      </div>
      <span className="text-xl font-bold tracking-tighter text-foreground">
        Transcend3D
      </span>
    </Link>
  );
}
