import { IntentLink } from "@/components/hive/IntentLink";
import { MinPage, MinSection } from "@/components/minimal/Page";

export default function NotFound() {
  return (
    <MinPage label="404" title="Not here." intro="That page does not exist. Everything current is linked below.">
      <MinSection label="01 / Go to">
        <p className="min-links">
          <IntentLink href="/">Home ↗</IntentLink>
          <IntentLink href="/projects">Projects ↗</IntentLink>
          <IntentLink href="/writing">Writing ↗</IntentLink>
          <IntentLink href="/contact">Contact ↗</IntentLink>
        </p>
      </MinSection>
    </MinPage>
  );
}
