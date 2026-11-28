/****
  Disable surfingkey for specific key
****/
api.map("i", "k"); // Scroll up
api.map("k", "j"); // Scroll down
api.map("u", "u"); // Half scroll up
api.map("m", "d"); // Half scroll down
api.map("j", "f"); // jump

api.map("h", "S"); // Go back history
api.map("l", "D"); // Go forwa history

// api.map('<Ctrl-h>', 'E'); // Select left Tab
// api.map('<Ctrl-l>', 'R'); // Selct right Tab
// Google Docs のショートカットにキーが取られてしまうため、
// 上記二つのショートカットは、ブラウザ側のショートカットで設定を行う事で優先して動くようにする

/****
  Disable surfingkey for specific key
****/

// Gmail
api.unmap("x", /mail.google.com/); // Select Thread
api.unmap("d", /mail.google.com/); // Delete Thread
api.unmap("s", /mail.google.com/); // Toggle Start
api.unmap("m", /mail.google.com/); // Move Thread

// Youtube
api.unmap("j", /www.youtube.com\/watch/); // rewind 10s
api.unmap("k", /www.youtube.com\/watch/); // play & stop
api.unmap("l", /www.youtube.com\/watch/); // forward 10s
api.unmap("Up", /www.youtube.com\/watch/); // volume up
api.unmap("Down", /www.youtube.com\/watch/); // volume down
api.unmap("Space", /www.youtube.com\/watch/); // play & stop

// Disable surfingkeys 
api.unmapAllExcept([], /docs.google.com/);
api.unmapAllExcept([], /monkeytype.com/);
api.unmapAllExcept([], /usevia.app/);
api.unmapAllExcept([], /remotedesktop.google.com/);
