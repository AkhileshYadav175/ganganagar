/**
 * Site icons: Phosphor "fill" style (solid), with "bold" for arrows and
 * small UI marks where a filled shape would read as a blob.
 * Exported under the names the site already uses, so sections import from here.
 */
import type { ComponentProps } from "react";
import {
  AirplaneLandingIcon,
  AirplaneTakeoffIcon,
  AirplaneTiltIcon,
  ArmchairIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  BabyIcon,
  CalendarDotsIcon,
  CameraIcon,
  CaretRightIcon,
  CarIcon,
  ChatCircleDotsIcon,
  CheckCircleIcon,
  CheckIcon,
  ClockIcon,
  CurrencyInrIcon,
  DoorOpenIcon,
  EnvelopeIcon,
  FileTextIcon,
  HandshakeIcon,
  HeartIcon,
  ListIcon,
  MapPinIcon,
  MountainsIcon,
  PaperPlaneTiltIcon,
  PathIcon,
  PauseIcon,
  PhoneIcon,
  PlayIcon,
  PlusIcon,
  SealCheckIcon,
  ShieldCheckIcon,
  FlowerLotusIcon,
  StarIcon,
  SuitcaseRollingIcon,
  UserIcon,
  UsersIcon,
  XIcon,
} from "@phosphor-icons/react/dist/ssr";
import type { Icon as PhosphorIcon, IconWeight } from "@phosphor-icons/react";

export type IconProps = Omit<ComponentProps<PhosphorIcon>, "ref">;
export type SiteIcon = (props: IconProps) => React.JSX.Element;

function make(Base: PhosphorIcon, weight: IconWeight, name: string): SiteIcon {
  const C = (props: IconProps) => <Base weight={weight} aria-hidden {...props} />;
  C.displayName = name;
  return C;
}

/* Solid icons */
export const Baby = make(BabyIcon, "fill", "Baby");
export const BadgeIndianRupee = make(CurrencyInrIcon, "fill", "BadgeIndianRupee");
export const CalendarDays = make(CalendarDotsIcon, "fill", "CalendarDays");
export const Camera = make(CameraIcon, "fill", "Camera");
export const Car = make(CarIcon, "fill", "Car");
export const CheckCircle2 = make(CheckCircleIcon, "fill", "CheckCircle2");
export const Clock = make(ClockIcon, "fill", "Clock");
export const DoorOpen = make(DoorOpenIcon, "fill", "DoorOpen");
export const FileCheck2 = make(SealCheckIcon, "fill", "FileCheck2");
export const FileText = make(FileTextIcon, "fill", "FileText");
export const Heart = make(HeartIcon, "fill", "Heart");
export const HeartHandshake = make(HandshakeIcon, "fill", "HeartHandshake");
export const Luggage = make(SuitcaseRollingIcon, "fill", "Luggage");
export const Mail = make(EnvelopeIcon, "fill", "Mail");
export const MapPin = make(MapPinIcon, "fill", "MapPin");
export const MessageCircle = make(ChatCircleDotsIcon, "fill", "MessageCircle");
export const Mountain = make(MountainsIcon, "fill", "Mountain");
export const Pause = make(PauseIcon, "fill", "Pause");
export const Phone = make(PhoneIcon, "fill", "Phone");
export const PlaneLanding = make(AirplaneLandingIcon, "fill", "PlaneLanding");
export const Plane = make(AirplaneTiltIcon, "fill", "Plane");
export const PlaneTakeoff = make(AirplaneTakeoffIcon, "fill", "PlaneTakeoff");
export const Play = make(PlayIcon, "fill", "Play");
export const Route = make(PathIcon, "fill", "Route");
export const Send = make(PaperPlaneTiltIcon, "fill", "Send");
export const ShieldCheck = make(ShieldCheckIcon, "fill", "ShieldCheck");
export const Sofa = make(ArmchairIcon, "fill", "Sofa");
export const Lotus = make(FlowerLotusIcon, "fill", "Lotus");
export const Star = make(StarIcon, "fill", "Star");
export const UserRound = make(UserIcon, "fill", "UserRound");
export const Users = make(UsersIcon, "fill", "Users");

/* UI marks: bold, so arrows and ticks stay crisp */
export const ArrowLeft = make(ArrowLeftIcon, "bold", "ArrowLeft");
export const ArrowRight = make(ArrowRightIcon, "bold", "ArrowRight");
export const ArrowUpRight = make(ArrowUpRightIcon, "bold", "ArrowUpRight");
export const Check = make(CheckIcon, "bold", "Check");
export const ChevronRight = make(CaretRightIcon, "bold", "ChevronRight");
export const Menu = make(ListIcon, "bold", "Menu");
export const Plus = make(PlusIcon, "bold", "Plus");
export const X = make(XIcon, "bold", "X");
