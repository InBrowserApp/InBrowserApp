## How to clear all outputs in a Jupyter notebook

Choose a UTF-8 `.ipynb` file in notebook format 4. Download the cleaned copy and open it in JupyterLab or VS Code. The original file stays unchanged. You can also check the copy in the [notebook viewer](../notebook-viewer/).

For example, if a cell prints a log and displays a chart, both outputs disappear. The code that produced them stays in place. Run the cell again in a suitable environment to regenerate the results. Clearing large embedded plots can shrink a notebook and make code changes easier to review in Git.

## What changes in the file?

Each code cell gets an empty `outputs` list and a null `execution_count`. This clears saved results, including error tracebacks, even in collapsed cells. The tool also removes `metadata.widgets` from the notebook so saved interactive widget data does not travel with the copy.

Cell order, IDs, source text, attachments and other metadata stay intact. Check these for secrets and personal information before sharing. Clearing outputs does not erase Git history. If you need a report with the charts still visible, [export the original notebook to PDF](../ipynb-to-pdf-converter/).
