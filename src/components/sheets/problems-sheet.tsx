import type { ReactNode } from "react";
import { appendixProjects, featuredProjects, type FigureId } from "@/data/projects";
import { Sheet } from "@/components/pad/sheet";
import { AppendixCard, ProblemBlock } from "@/components/problem/problem-block";
import { GatePipelineFig } from "@/components/figures/gate-pipeline-fig";
import { TutorFig } from "@/components/figures/tutor-fig";
import { PinchFig } from "@/components/figures/pinch-fig";
import { RoomReadFig } from "@/components/figures/roomread-fig";
import { TensorFig } from "@/components/figures/tensor-fig";
import { WarcraftFig } from "@/components/figures/warcraft-fig";

const FIGURES: Record<FigureId, { readonly node: ReactNode; readonly caption: string }> = {
  gate: {
    node: <GatePipelineFig />,
    caption: "Review is one input; the gate opens only on evidence and a passing regression run.",
  },
  tutor: {
    node: <TutorFig />,
    caption: "Select the equation, ask, then follow a citation to its page. Sample lecture content.",
  },
  pinch: {
    node: <PinchFig />,
    caption: "Pinch past the calibrated threshold, then drop tracking while the button is held. Simulated input.",
  },
  roomread: {
    node: <RoomReadFig />,
    caption: "Pick a claim to trace it to its excerpts. Fictional subject and invented sources, not any real person's words.",
  },
  tensor: {
    node: <TensorFig />,
    caption: "Toggle tensors and watch logical size and retained memory diverge. Sample float32 tensors.",
  },
  warcraft: {
    node: <WarcraftFig />,
    caption: "One tick of the observe-and-act loop. Sample observation values.",
  },
};

export function ProblemsSheet() {
  return (
    <Sheet id="problems" title="Problems">
      <div className="problems">
        {featuredProjects.map((project) => {
          const figure = project.figure ? FIGURES[project.figure] : undefined;
          return (
            <ProblemBlock
              key={project.id}
              project={project}
              figure={figure?.node}
              figureCaption={figure?.caption}
            />
          );
        })}
      </div>
    </Sheet>
  );
}

export function AppendixSheet() {
  return (
    <Sheet id="appendix" title="Appendix">
      <div className="appendix">
        {appendixProjects.map((project) => (
          <AppendixCard key={project.id} project={project} />
        ))}
      </div>
    </Sheet>
  );
}
