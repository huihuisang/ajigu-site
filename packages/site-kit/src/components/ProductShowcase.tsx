import type { ReactNode } from "react";
import type { EditorialSection as Section } from "../models";
import { EditorialSection } from "./EditorialSection";

interface Props {
  title: string;
  workflow?: Section;
  demoId?: string;
  children?: ReactNode;
}

export function ProductShowcase({ title, workflow, demoId, children }: Props) {
  return (
    <section className="studio-demo studio-shell" id="showcase">
      {workflow && <EditorialSection section={workflow} ordered />}
      <div className="demo-content" id={demoId}>
        {workflow ? <h3>{title}</h3> : <h2>{title}</h2>}
        {children}
      </div>
    </section>
  );
}
