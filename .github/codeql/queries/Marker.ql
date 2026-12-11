/**
 * @name c2x-X7-H7 marker query
 * @description Probe query used to see whether repository query packs are loaded.
 * @kind problem
 * @id js/c2x-x7-h7-marker
 * @problem.severity warning
 */
import javascript

from File f
where f.getBaseName() = "index.js"
select f, "C2X-X7-H7-QUERY-MARKER loaded repository query pack"
