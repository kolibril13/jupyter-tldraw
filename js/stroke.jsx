import * as React from "react";
import { createRender, useModelState } from "@anywidget/react";
import { Tldraw } from "@tldraw/tldraw";
import { licenseKey } from "./license.js";
import "@tldraw/tldraw/tldraw.css";
import "./widget.css";

const render = createRender(() => {
  const [width] = useModelState("width");
  const [height] = useModelState("height");
  const [, setStroke] = useModelState("stroke");

  const handleMount = (editor) => {
    editor.store.listen(() => {
      if (!editor.isIn("draw.drawing")) return;

      const shapes = editor.getCurrentPageShapesSorted();
      if (shapes.length === 0) return;
      const last = shapes[shapes.length - 1];
      if (last.type !== "draw") return;

      const geo = editor.getShapeGeometry(last.id);
      if (!geo?.vertices?.length) return;

      const transform = editor.getShapePageTransform(last.id);
      setStroke(
        geo.vertices.map((p) => {
          const tp = transform.applyToPoint(p);
          return [tp.x, tp.y];
        })
      );
    });
  };

  return (
    <div style={{ position: "relative", width, height }}>
      <Tldraw
        licenseKey={licenseKey}
        autoFocus={false}
        onMount={handleMount}
      />
    </div>
  );
});

export default { render };
