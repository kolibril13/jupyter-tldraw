import * as React from "react";
import { createRender, useModelState } from "@anywidget/react";
import { Tldraw, createShapeId, toRichText } from "@tldraw/tldraw";
import { licenseKey } from "./license.js";
import "@tldraw/tldraw/tldraw.css";
import "./widget.css";

const MONKEY_ID = createShapeId("monkey");

const render = createRender(() => {
  const [width] = useModelState("width");
  const [height] = useModelState("height");
  const [, setX] = useModelState("x");
  const [, setY] = useModelState("y");

  const handleMount = React.useCallback((editor) => {
    editor.createShape({
      id: MONKEY_ID,
      type: "text",
      x: 100,
      y: 100,
      props: { richText: toRichText("🐒"), size: "xl", autoSize: true },
    });

    setX(100);
    setY(100);

    return editor.store.listen(({ changes }) => {
      if (MONKEY_ID in (changes.updated ?? {})) {
        const [, after] = changes.updated[MONKEY_ID];
        setX(after.x);
        setY(after.y);
      }
    });
  }, [setX, setY]);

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
