import { redirect } from "next/navigation";

// "Contacto" ahora vive en el home (con scroll parallax).
export default function ContactoRedirect() {
  redirect("/#contacto");
}
