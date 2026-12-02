import {
  MonitorX, Receipt, ShieldAlert, Lock, Users, Scale, Recycle, Megaphone,
  FlaskConical, Wrench, CloudCog, Share2, Lightbulb, MessageCircleHeart, GraduationCap,
} from "lucide-react";

// Icônes utilisables par nom depuis les fichiers de données (src/data).
const ICONES = {
  MonitorX, Receipt, ShieldAlert, Lock, Users, Scale, Recycle, Megaphone,
  FlaskConical, Wrench, CloudCog, Share2, Lightbulb, MessageCircleHeart, GraduationCap,
};

export default function Icone({ nom, taille = 22 }) {
  const Composant = ICONES[nom];
  return Composant ? <Composant size={taille} aria-hidden="true" strokeWidth={2} /> : null;
}
