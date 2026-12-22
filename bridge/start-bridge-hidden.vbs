' Uruchamia bridge BEZ okna konsoli (Windows). Dwuklik = bridge działa w tle.
' Zatrzymanie: Menedżer zadań → zakończ proces node.exe (lub wyloguj się).
Set sh = CreateObject("WScript.Shell")
sh.CurrentDirectory = CreateObject("Scripting.FileSystemObject").GetParentFolderName(WScript.ScriptFullName) & "\.."
sh.Run "node bridge\bridge.js", 0, False
