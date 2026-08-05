import { Container } from "@/components/ui/Container";
import { CLIENTS } from "@/data/clients";

export function ClientsStrip() {
  return (
    <div className="border-y border-border-soft bg-bg-base py-10">
      <Container>
        <p className="text-center font-mono text-xs uppercase tracking-[0.2em] text-paper-muted">
          Vertrauen von Unternehmen wie
        </p>
        <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {CLIENTS.map((client) => (
            <li key={client} className="font-heading text-lg font-medium text-paper-muted/80">
              {client}
            </li>
          ))}
        </ul>
      </Container>
    </div>
  );
}
