import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";

export const Route = createFileRoute("/business-profile")({
  component: RedirectToBussinessCard,
});

function RedirectToBussinessCard() {
  const navigate = useNavigate();
  useEffect(() => {
    navigate({ to: "/bussiness-card", replace: true });
  }, [navigate]);
  return null;
}
