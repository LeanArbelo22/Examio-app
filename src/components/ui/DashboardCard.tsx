import Link from "next/link";

interface DashboardCardProps {
  title: string;
  description: string;
  icon: string;
  href: string;
  accentColor: string;
}

export function DashboardCard({
  title,
  description,
  icon,
  href,
  accentColor,
}: DashboardCardProps) {
  return (
    <Link href={href}>
      <div
        className={`
      p-6 rounded-lg 
      bg-white 
      shadow-sm border border-gray-100 
      hover:shadow-md 
      transition duration-200 cursor-pointer
      group hover:border-transparent
    `}
      >
        <div className={`text-3xl mb-3 ${accentColor.split(" ")[0]}`}>
          {icon}
        </div>
        <h2 className='text-xl font-semibold text-gray-800 mb-1 group-hover:text-indigo-600 transition-colors'>
          {title}
        </h2>
        <p className='text-sm text-gray-500'>{description}</p>
      </div>
    </Link>
  );
}
