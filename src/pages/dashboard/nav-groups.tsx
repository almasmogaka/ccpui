import {
  CalendarIcon,
  ChartPieIcon,
  DocumentDuplicateIcon,
  FolderIcon,
  HomeIcon,
  UsersIcon,
} from "@heroicons/react/24/outline";
import type { ForwardRefExoticComponent, RefAttributes, SVGProps } from "react";
import { Link } from "react-router";

type IGroup = {
  id: number;
  name: string;
  members?: number;
  href: string;
  icon?: ForwardRefExoticComponent<
    Omit<SVGProps<SVGSVGElement>, "ref"> & {
      title?: string;
      titleId?: string;
    } & RefAttributes<SVGSVGElement>
  >;
  current?: boolean;
};

const groups = [
  {
    id: 1,
    name: "Golden Circle",
    members: 20,
    href: "/dashboard/1",
    icon: HomeIcon,
    current: true,
  },
  {
    id: 2,
    name: "Phoenix Initiative",
    members: 5,
    href: "/dashboard/2",
    icon: UsersIcon,
    current: false,
  },
  {
    id: 3,
    name: "Mwangaza Network",
    members: 14,
    href: "/dashboard/3",
    icon: FolderIcon,
    current: false,
  },
  {
    id: 4,
    name: "Silverline Group",
    members: 145,
    href: "/dashboard/4",
    icon: CalendarIcon,
    current: false,
  },
  {
    id: 5,
    name: "The Umoja Alliance",
    members: 212,
    href: "/dashboard/5",
    icon: DocumentDuplicateIcon,
    current: false,
  },
  {
    id: 6,
    name: "Safari Fellowship",
    members: 7,
    href: "/dashboard/6",
    icon: ChartPieIcon,
    current: false,
  },
  {
    id: 7,
    name: "The Eagle Fund",
    members: 17,
    href: "/dashboard/7",
    icon: CalendarIcon,
    current: false,
  },
  {
    id: 8,
    name: "The Angwenyi Fund",
    members: 19,
    href: "/dashboard/8",
    icon: DocumentDuplicateIcon,
    current: false,
  },
  {
    id: 9,
    name: "Swafe Family Limited",
    members: 31,
    href: "/dashboard/9",
    icon: ChartPieIcon,
    current: false,
  },
];

export default function NavGroups() {
  // const navigate = useNavigate();
  //   const [sidebarOpen, setSidebarOpen] = useState(false);
  //   const { setHeader, setGroupName } = useState({null});

  // const onSelectGroup = (group: IGroup) => {
  //   // setGroupName(group.name);
  //   // setHeader(2);
  //   navigate(group.href);
  // };

  return (
    <>
      <nav className="flex flex-1 flex-col">
        {groups.map((group: IGroup, i) => (
          // <div
          //   key={group.id}
          //   onClick={() => onSelectGroup(group)}
          //   className="flex space-x-3 px-3 py-4 cursor-pointer hover:bg-[#F7F7F7]"
          // >
          <Link
            key={group.id}
            to={`/dashboard/${group.id}`}
            className="flex space-x-3 px-3 py-4 cursor-pointer hover:bg-[#F7F7F7]"
          >
            <div className="shrink-0 ">
              {i === 0 ? (
                <img
                  alt="avatar"
                  src="/avatar.jpg"
                  className="h-10 w-10 rounded-full"
                  width={40}
                  height={40}
                />
              ) : i === 1 ? (
                <img
                  alt="avatar1"
                  src="/avatar1.jpg"
                  className="h-10 w-10 rounded-full"
                  width={40}
                  height={40}
                />
              ) : (
                <img
                  alt="avatar2"
                  src="/avatar2.jpg"
                  className="h-10 w-10 rounded-full"
                  width={40}
                  height={40}
                />
              )}
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-[#141414] leading-5 not-italic">
                {group.name}
              </p>
              <p className="text-sm font-normal text-[#525252] leading-5 not-italic">
                {group.members} Members
              </p>
            </div>
          </Link>
        ))}
      </nav>
    </>
  );
}
