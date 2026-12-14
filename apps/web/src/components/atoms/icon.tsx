import {
  MdAccountCircle,
  MdCalendarMonth,
  MdKeyboardArrowDown,
  MdLocationOn,
  MdLogin,
  MdSearch,
} from "react-icons/md";

// Nomes iguais aos do Material Icons usados no Figma.
const icons = {
  account_circle: MdAccountCircle,
  calendar_month: MdCalendarMonth,
  keyboard_arrow_down: MdKeyboardArrowDown,
  location_on: MdLocationOn,
  login: MdLogin,
  search: MdSearch,
};

export type IconName = keyof typeof icons;

export const iconNames = Object.keys(icons) as IconName[];

type IconProps = { name: IconName; size?: number; className?: string };

/** Decorativo: herda a cor do texto e sempre acompanha um rótulo. */
export function Icon({ name, size = 16, className = "" }: IconProps) {
  const Svg = icons[name];
  return <Svg aria-hidden size={size} className={`shrink-0 ${className}`} />;
}
