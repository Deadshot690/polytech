import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";

export const Route = createFileRoute("/qr-code")({
  component: QRCodeRedirect,
});

function QRCodeRedirect() {
  const navigate = useNavigate();
  useEffect(() => {
    navigate({ to: "/bussiness-card", replace: true });
  }, [navigate]);
  return null;
}
