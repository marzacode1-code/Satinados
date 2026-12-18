import { redirect } from "next/navigation";

// Las preguntas frecuentes ahora viven en el home (con scroll parallax).
export default function FaqRedirect() {
  redirect("/#faq");
}
