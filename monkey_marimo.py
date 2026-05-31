import marimo

__generated_with = "0.23.8"
app = marimo.App()


@app.cell
def _():
    import marimo as mo
    from tldraw import MonkeyWidget

    return MonkeyWidget, mo


@app.cell
def _(MonkeyWidget, mo):
    m = mo.ui.anywidget(MonkeyWidget(width=900, height=440))
    m
    return (m,)


@app.cell
def _(m):
    m.x, m.y
    return


@app.cell
def _():
    import pathlib
    js_file = pathlib.Path("/Users/jan-hendrik/projects/jupyter-tldraw/src/tldraw/static/monkey.js")

    css_file = pathlib.Path("/Users/jan-hendrik/projects/jupyter-tldraw/src/tldraw/static/monkey.css")

    return css_file, js_file


@app.cell
def _(css_file, js_file):
    import anywidget

    from traitlets import Int, Float

    class Widget(anywidget.AnyWidget):

        width = Int(600).tag(sync=True)
        height = Int(300).tag(sync=True)
        x = Float(0).tag(sync=True)
        y = Float(0).tag(sync=True)
        _esm = js_file.read_text()
        _css = css_file.read_text()

    widget = Widget()
    widget
    return (widget,)


@app.cell
def _(js_file, widget):
    widget._esm=js_file.read_text()
    return


@app.cell
def _():
    return


if __name__ == "__main__":
    app.run()
