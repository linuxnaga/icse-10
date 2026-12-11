import {
  Anchor, Apple, ArrowLeftRight, ArrowUpDown, Atom, Award, Baby, BadgePercent, Banknote, BarChart3, BatteryCharging, Beaker,
  Binary, Bird, Bomb, Bone, BookOpen, Box, Boxes, Braces, Brain, Briefcase, Bug, Building2, Calculator, CalendarCheck,
  CalendarHeart, Camera, Castle, Circle, ClipboardList, CloudRain, Code2, Cog, Coins, Compass, Cone, Crown, Cylinder, Dices,
  Diff, Dna, Drama, Droplets, Ear, Egg, Equal, Eye, Factory, Feather, FileText, Fingerprint, Flag, Flame, FlaskConical,
  FlaskRound, Footprints, Fuel, Gavel, Gem, Ghost, GitBranch, Glasses, Globe, Grid3x3, Hammer, Hand, Handshake, Heart,
  HeartPulse, Hexagon, Hourglass, Infinity as InfinityIcon, KeyRound, Landmark, Languages, Laptop, Layers, Leaf, Library,
  Lightbulb, LineChart, ListOrdered, Lock, Magnet, Mail, Map, Medal, Megaphone, MessageSquare, Mic, Microscope, Milestone,
  Mountain, Move, Network, Orbit, Package, Palette, PenLine, Percent, PersonStanding, PieChart, PiggyBank, Pickaxe, Plane,
  Plug, Pyramid, Quote, Radiation, Rainbow, Receipt, Recycle, Repeat, Repeat2, Rocket, RotateCw, Ruler, Scale, School,
  ScrollText, Shapes, Shell, Shield, ShieldCheck, Ship, ShoppingBag, ShoppingCart, Sigma, Signpost, Skull, Snowflake,
  Sparkles, Spline, Split, Sprout, Store, Sun, Sunset, Sword, Swords, Tag, Target, Telescope, Tent, Terminal, TestTube,
  Thermometer, Train, Trash2, TreePine, Trees, TrendingUp, Triangle, Truck, Tv, Umbrella, UserCheck, Users, Variable,
  Volume2, Vote, Wallet, Waves, Wheat, Wind, Workflow, Wrench, Zap, HelpCircle, PenLine as Pen,
  type LucideIcon, type LucideProps,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  Anchor, Apple, ArrowLeftRight, ArrowUpDown, Atom, Award, Baby, BadgePercent, Banknote, BarChart3, BatteryCharging, Beaker,
  Binary, Bird, Bomb, Bone, BookOpen, Box, Boxes, Braces, Brain, Briefcase, Bug, Building2, Calculator, CalendarCheck,
  CalendarHeart, Camera, Castle, Circle, ClipboardList, CloudRain, Code2, Cog, Coins, Compass, Cone, Crown, Cylinder, Dices,
  Diff, Dna, Drama, Droplets, Ear, Egg, Equal, Eye, Factory, Feather, FileText, Fingerprint, Flag, Flame, FlaskConical,
  FlaskRound, Footprints, Fuel, Gavel, Gem, Ghost, GitBranch, Glasses, Globe, Grid3x3, Hammer, Hand, Handshake, Heart,
  HeartPulse, Hexagon, Hourglass, Infinity: InfinityIcon, KeyRound, Landmark, Languages, Laptop, Layers, Leaf, Library,
  Lightbulb, LineChart, ListOrdered, Lock, Magnet, Mail, Map, Medal, Megaphone, MessageSquare, Mic, Microscope, Milestone,
  Mountain, Move, Network, Orbit, Package, Palette, PenLine, Pen, Percent, PersonStanding, PieChart, PiggyBank, Pickaxe,
  Plane, Plug, Pyramid, Quote, Radiation, Rainbow, Receipt, Recycle, Repeat, Repeat2, Rocket, RotateCw, Ruler, Scale,
  School, ScrollText, Shapes, Shell, Shield, ShieldCheck, Ship, ShoppingBag, ShoppingCart, Sigma, Signpost, Skull,
  Snowflake, Sparkles, Spline, Split, Sprout, Store, Sun, Sunset, Sword, Swords, Tag, Target, Telescope, Tent, Terminal,
  TestTube, Thermometer, Train, Trash2, TreePine, Trees, TrendingUp, Triangle, Truck, Tv, Umbrella, UserCheck, Users,
  Variable, Volume2, Vote, Wallet, Waves, Wheat, Wind, Workflow, Wrench, Zap,
};

export const ICON_NAMES = Object.keys(ICONS);

export function Icon({ name, ...props }: { name: string } & LucideProps) {
  const C = ICONS[name] ?? HelpCircle;
  return <C {...props} />;
}
