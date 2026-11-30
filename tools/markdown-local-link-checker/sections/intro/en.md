## How to check Markdown links in a folder

Choose the repository or documentation folder that contains the Markdown files and their linked assets. The checker scans Markdown links and images, including reference links and links to headings in the same file. Open the source file listed for each issue to find the link and fix it. The checker reads your selected files in the browser.

## How relative paths and heading links work

A link such as `../images/logo.png` is resolved from the Markdown file that contains it. A path starting with / is resolved from the selected folder, following GitHub repository link rules. For Markdown targets, the checker verifies GitHub-style heading anchors, including suffixes for repeated headings. External URLs are skipped. Links to non-Markdown files are checked for file existence.

## How to fix broken Markdown links

Check the spelling and capitalization of file and folder names. Use `%20` for a space in a link destination. For a missing heading, verify the fragment after `#` against the heading in the target Markdown file. If a link leads outside the selected folder, choose the project root that contains the target and check again.
