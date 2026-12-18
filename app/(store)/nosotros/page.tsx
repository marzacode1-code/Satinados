import { redirect } from "next/navigation";

// "Sobre nosotros" ahora vive en el home (con scroll parallax).
export default function NosotrosRedirect() {
  redirect("/#nosotros");
}
