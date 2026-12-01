export const sample = `diff --git a/src/greeting.js b/src/greeting.js
index 24a94b1..6d07db2 100644
--- a/src/greeting.js
+++ b/src/greeting.js
@@ -1,4 +1,5 @@
 export function greet(name) {
-  return "Hello, " + name
+  const recipient = name.trim() || "there"
+  return \`Hello, \${recipient}!\`
 }
\x20
diff --git a/README.md b/README.md
index 8b13789..96f97b0 100644
--- a/README.md
+++ b/README.md
@@ -1,2 +1,3 @@
 # Greeting
-A small JavaScript example.
+A small JavaScript example with a fallback greeting.
+Run the example with Node.js.
diff --git a/scripts/run.sh b/scripts/example.sh
similarity index 100%
rename from scripts/run.sh
rename to scripts/example.sh
`
