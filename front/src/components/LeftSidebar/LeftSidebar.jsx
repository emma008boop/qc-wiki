import { NavLink } from "react-router-dom";
import "./LeftSidebar.scss";
import SidebarGroup from "./SidebarGroup/SidebarGroup";

function LeftSidebar() {
  const menuData = [
    {
      title: "Omega MGA",
      defaultOpen: false,
      links: [
        {
          label: "General",
          href: "/documentation/getting-started",
        },
        {
          label: "Proceso ",
          href: "/documentation/download",
        },
      ],
    },
    {
      title: "Trinity",
      defaultOpen: false,
      links: [
        {
          label: "Arquitectura",
          href: "/general-trinity",
        },
        {
          label: "API",
          href: "/api",
        },
        {
          label: "Contribuir",
          href: "/contributing",
        },
      ],
    },
  ];

  return (
    <aside className="left-sidebar">
      <nav
        className="left-sidebar__navigation"
        aria-label="Navegación de documentación"
      >
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `left-sidebar__home ${
              isActive ? "left-sidebar__home--active" : ""
            }`
          }
        >
          QC Wiki
        </NavLink>

        <span className="left-sidebar__mga">
          MGA's
        </span>

        {menuData.map((group) => (
          <SidebarGroup
            key={group.title}
            title={group.title}
            links={group.links}
            defaultOpen={group.defaultOpen}
          />
        ))}
      </nav>
    </aside>
  );
}

export default LeftSidebar;