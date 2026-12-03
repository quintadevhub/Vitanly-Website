import { useEffect, useState } from "react";
import DietPlanForm from "../DietPlanForm";
import { OPEN_FORM_EVENT } from "../../lib/christmasSale";

type Request = { source?: string; badge?: string };

/** One shared diet plan form that offer buttons anywhere can open */
export default function DietFormHost() {
  const [request, setRequest] = useState<Request | null>(null);

  useEffect(() => {
    const open = (event: Event) =>
      setRequest((event as CustomEvent<Request>).detail ?? {});
    window.addEventListener(OPEN_FORM_EVENT, open);
    return () => window.removeEventListener(OPEN_FORM_EVENT, open);
  }, []);

  return (
    <DietPlanForm
      open={request !== null}
      onClose={() => setRequest(null)}
      source={request?.source}
      badge={request?.badge}
    />
  );
}
