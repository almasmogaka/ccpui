import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import {
  CodeBracketIcon,
  EllipsisVerticalIcon,
  FlagIcon,
  StarIcon,
} from "@heroicons/react/20/solid";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router";
import api from "../../api/axios.config";

type IGroup = {
  id: number;
  name: string;
  members?: number;
  href: string;
  current?: boolean;
};

// const groups = [
//   {
//     id: 1,
//     name: "Golden Circle",
//     members: 20,
//     href: "/dashboard/1",
//     current: true,
//   },
//   {
//     id: 2,
//     name: "Phoenix Initiative",
//     members: 5,
//     href: "/dashboard/2",
//     current: false,
//   },
//   {
//     id: 3,
//     name: "Mwangaza Network",
//     members: 14,
//     href: "/dashboard/3",
//     current: false,
//   },
//   {
//     id: 4,
//     name: "Silverline Group",
//     members: 145,
//     href: "/dashboard/4",
//     current: false,
//   },
//   {
//     id: 5,
//     name: "The Umoja Alliance",
//     members: 212,
//     href: "/dashboard/5",
//     current: false,
//   },
//   {
//     id: 6,
//     name: "Safari Fellowship",
//     members: 7,
//     href: "/dashboard/6",
//     current: false,
//   },
//   {
//     id: 7,
//     name: "The Eagle Fund",
//     members: 17,
//     href: "/dashboard/7",
//     current: false,
//   },
//   {
//     id: 8,
//     name: "The Angwenyi Fund",
//     members: 19,
//     href: "/dashboard/8",
//     current: false,
//   },
//   {
//     id: 9,
//     name: "Swafe Family Limited",
//     members: 31,
//     href: "/dashboard/9",
//     current: false,
//   },
// ];
export default function GroupCards() {
  const getGroups = () =>
    api.get(`/v1/groups`).then((response) => response.data);
  const navigate = useNavigate();
  const onSelectGroup = (group: IGroup) => {
    navigate(group.href);
  };
  const { isLoading, data: groups } = useQuery({
    queryKey: ["cf_groups"],
    queryFn: getGroups,
  });

  return (
    <>
      {isLoading && (
        <div>Loading...</div> // <RefreshIcon className="w-10 h-10 animate-spin mx-auto"></RefreshIcon>
      )}
      <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-8 lg:max-w-none lg:grid-cols-3">
        {groups.map((group: IGroup) => (
          <div
            key={group.id}
            className="flex flex-col shadow rounded-lg bg-white"
          >
            <dt className="border-b border-gray-300 p-5">
              <div className="flex flex-1 flex-col gap-y-6">
                <div className="flex space-x-3">
                  <div className="shrink-0">
                    <img
                      alt="avatar"
                      src="/avatar.jpg"
                      className="h-10 w-10 rounded-full"
                      width={40}
                      height={40}
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p
                      className="text-sm font-semibold truncate text-gray-900 cursor-pointer"
                      onClick={() => onSelectGroup(group)}
                    >
                      {group.name}
                    </p>
                    <p className="text-sm text-gray-500">
                      {group.members} Members
                    </p>
                  </div>
                  <div className="flex shrink-0 self-center">
                    <Menu as="div" className="relative inline-block text-left">
                      <div>
                        <MenuButton className="-m-2 flex items-center rounded-full p-2 text-gray-400 hover:text-gray-600">
                          <span className="sr-only">Open options</span>
                          <EllipsisVerticalIcon
                            aria-hidden="true"
                            className="h-5 w-5"
                          />
                        </MenuButton>
                      </div>

                      <MenuItems
                        transition
                        className="absolute right-0 z-10 mt-2 w-56 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 transition focus:outline-none data-closed:scale-95 data-closed:transform data-closed:opacity-0 data-enter:duration-100 data-leave:duration-75 data-enter:ease-out data-leave:ease-in"
                      >
                        <div className="py-1">
                          <MenuItem>
                            <a
                              href="#"
                              className="flex px-4 py-2 text-sm text-gray-700 data-focus:bg-gray-100 data-focus:text-gray-900"
                            >
                              <StarIcon
                                aria-hidden="true"
                                className="mr-3 h-5 w-5 text-gray-400"
                              />
                              <span>Leave group</span>
                            </a>
                          </MenuItem>
                          <MenuItem>
                            <a
                              href="#"
                              className="flex px-4 py-2 text-sm text-gray-700 data-focus:bg-gray-100 data-focus:text-gray-900"
                            >
                              <CodeBracketIcon
                                aria-hidden="true"
                                className="mr-3 h-5 w-5 text-gray-400"
                              />
                              <span>Archive group</span>
                            </a>
                          </MenuItem>
                          <MenuItem>
                            <a
                              href="#"
                              className="flex px-4 py-2 text-sm text-gray-700 data-focus:bg-gray-100 data-focus:text-gray-900"
                            >
                              <FlagIcon
                                aria-hidden="true"
                                className="mr-3 h-5 w-5 text-gray-400"
                              />
                              <span>Report Abuse</span>
                            </a>
                          </MenuItem>
                        </div>
                      </MenuItems>
                    </Menu>
                  </div>
                </div>
                <div className="-mb-1">{group.name}</div>
              </div>
            </dt>
            <dd className="grid justify-items-end py-4 px-6">
              <p className="text-base leading-7 text-gray-600 ">Open</p>
            </dd>
          </div>
        ))}
      </dl>
    </>
  );
}
