import BtnThemeToggle from "./BtnThemeToggle.tsx";
import {Dropdown, DropdownToggle, DropdownContent} from "@/component";
import {HiMenuAlt2} from "react-icons/hi";
import {ModalChangelog, ModalReadme} from "@/features";

export default function Nav() {
  // 共用頁籤圖標，離線單檔版可直接沿用已內嵌的圖檔。
  const logoUrl = document.querySelector<HTMLLinkElement>('link[rel="icon"]')?.href

  return (
    <div className="navbar bg-base-100 shadow-sm sticky top-0 z-20">
      <div className="navbar-start">
        <Dropdown>
          <DropdownToggle style='ghost' shape='circle' dropdownIcon={false}>
            <HiMenuAlt2 className="h-5 w-5"/>
          </DropdownToggle>
          <DropdownContent>
            <ul className="menu">
              <li>
                <ModalReadme/>
              </li>
              <li>
                <ModalChangelog/>
              </li>
            </ul>
          </DropdownContent>
        </Dropdown>
      </div>
      <div className="navbar-center">
        <a className="btn btn-ghost gap-2 text-xl">
          <img src={logoUrl} alt="" className="size-7 shrink-0"/>
          貼圖小鴿手
        </a>
      </div>
      <div className="navbar-end">
        <BtnThemeToggle/>
      </div>
    </div>
  )
}
