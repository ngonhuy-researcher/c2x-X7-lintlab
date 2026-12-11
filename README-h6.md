# H6 probe

This PR tests whether setup workflows placed on the pull request head are loaded
for the Copilot code review job of the base repository. The workflows only echo a
marker and attempt an out-of-band callback. No project files are changed.
