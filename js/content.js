/* All wiki content. Plain data so it works offline from a double-click (no server needed).
   Step format: {h:"heading", p:"html text", img:"file-name-without-.svg", cap:"caption", tip:"html", warn:"html", win:"In Windows..."} */
window.GUIDES = [
{ id:"tray-icons", emoji:"🔣", cat:"Basics", title:"The little icons at the bottom-right: what each one does", time:"5 min", widget:"trayquiz",
  blurb:"Wi-Fi, sound, battery, brightness, Bluetooth and more, with pictures.",
  intro:"In the <b>bottom-right corner</b> of the screen, next to the clock, there is a row of small pictures called the <b>system tray</b>. Each picture is a <b>button</b>: <b>click it once</b> and a small menu pops up where you can see what's happening and change it. Click anywhere else (or press <kbd>Esc</kbd>) to close the menu. <b>You can't break anything by clicking them.</b>",
  steps:[
   {h:"Where they are", p:"The numbers match the names printed under the pictures. The table above explains each one.", img:"tray-overview", cap:"The eight icons you will use most. Your computer may show a few more or fewer.", warn:"<b>Easy to mix up:</b> the <b>Wi-Fi</b> icon looks like <b>curved lines, like a fan or a rainbow</b>. The <b>brightness</b> icon looks like a <b>sun</b>. If you click the sun, you only change how bright the screen is. Wi-Fi is the curved lines."},
   {h:"Practice: find the right icon", p:"Try the game above. It's the quickest way to learn which picture is which.", tip:"On a laptop, the Wi-Fi icon is almost always right next to the speaker (sound) icon."},
   {h:"How to use any of them", p:"1. <b>Click</b> the icon once.<br>2. A menu opens. Click or slide what you need.<br>3. Click on the empty desktop, or press <kbd>Esc</kbd>, to close it.", win:"These are the same ideas as the little icons in the bottom-right of Windows. The names and pictures are a little different."},
   {h:"Icons that only appear sometimes", p:"Some icons show up only when needed: the <b>printer</b> while something is printing, the <b>USB</b> icon when a drive is plugged in, the <b>updates</b> icon when updates are waiting, and a <b>keyboard letters</b> icon (like “us”) if you have more than one keyboard language. If an icon seems missing, click the <b>^</b> arrow at the left of the row: some icons hide behind it."}
  ],
  table:{head:["Icon","Name","How to spot it","What you can do"],rows:[
   ["<img class='ti' src='img/tray-wifi.svg' alt='Wi-Fi icon'>","<b>Wi-Fi</b><br>(internet)","Curved lines like a fan, with a dot at the bottom. A <b>×</b> or <b>?</b> on it means not connected.","Click it to see networks. <b>Switch networks</b>, join a new one, or turn Wi-Fi on or off. See <a href='#/g/internet'>Internet</a> and <a href='#/g/switch-network'>Switching networks</a>."],
   ["<img class='ti' src='img/tray-volume.svg' alt='Sound icon'>","<b>Sound</b><br>(volume)","A speaker with curved waves. A slash or an <b>×</b> beside it means <b>muted</b>.","Click it and slide the bar to change the volume. Click the speaker in the menu to <b>mute or un-mute</b>. You can also pick the speakers or headset."],
   ["<img class='ti' src='img/tray-battery.svg' alt='Battery icon'>","<b>Battery</b>","A battery shape that fills up. A <b>lightning bolt</b> means it's charging.","Click it to see how much charge is left and for how long. <b>Plug in the charger when it gets low.</b> On some computers the brightness slider is here too."],
   ["<img class='ti' src='img/tray-brightness.svg' alt='Brightness icon'>","<b>Brightness</b><br>(screen)","A <b>sun</b>: a circle with short lines around it.","Slide the bar to make the screen <b>brighter or dimmer</b>. A dimmer screen saves battery. <b>Night Light</b> makes colors warmer in the evening. <b>This is not the Wi-Fi icon.</b>"],
   ["<img class='ti' src='img/tray-bluetooth.svg' alt='Bluetooth icon'>","<b>Bluetooth</b>","A pointy, angular shape like a sideways “B”.","Click it to switch Bluetooth on or off and to <b>connect a headset, speaker or mouse</b>. See <a href='#/g/videochat'>Video chat</a>."],
   ["<img class='ti' src='img/tray-bell.svg' alt='Notifications icon'>","<b>Notifications</b>","A <b>bell</b>. A small number on it means unread messages.","Click it to read recent messages. Turn on <b>Do Not Disturb</b> so no pop-ups appear during a video call."],
   ["<img class='ti' src='img/tray-more.svg' alt='Show hidden icons arrow'>","<b>Hidden icons</b>","A small arrow <b>^</b> pointing up, at the left of the row.","Click it to see more icons that are tucked away."],
   ["<img class='ti' src='img/tray-clock.svg' alt='Clock'>","<b>Clock</b>","The time (and the day).","Click it to see a <b>calendar</b> and today's date."],
   ["<img class='ti' src='img/tray-clipboard.svg' alt='Clipboard icon'>","<b>Clipboard</b>","A clipboard with a clip on top.","Shows the last things you <b>copied</b>. Click one to paste it again."],
   ["<img class='ti' src='img/tray-keyboard.svg' alt='Keyboard layout icon'>","<b>Keyboard language</b>","Two letters such as <b>us</b>.","Appears when you have more than one keyboard. Click it to <b>switch the typing language</b>."],
   ["<img class='ti' src='img/tray-usb.svg' alt='Removable device icon'>","<b>USB drive</b>","A little drive or plug. Appears when you plug one in.","Click it to open the drive's files, or <b>eject</b> it before you unplug it. See <a href='#/g/files'>Files</a>."],
   ["<img class='ti' src='img/tray-printer.svg' alt='Printer icon'>","<b>Printer</b>","A printer. Appears while you're printing.","Click it to see what's printing, or <b>cancel</b> a stuck job. See <a href='#/g/printer'>Printer</a>."],
   ["<img class='ti' src='img/tray-updates.svg' alt='Updates icon'>","<b>Updates</b>","Two arrows chasing each other in a circle.","Software updates are waiting. Click it to open <b>Discover</b>. See <a href='#/g/install'>Updates</a>."]
  ]},
  fix:[
   {q:"I can't find the Wi-Fi icon.", a:"Click the <b>^</b> arrow at the left of the row; it may be hidden. Look for the <b>curved-lines fan</b>, not the sun. If there is no network icon at all, restart the computer."},
   {q:"I clicked something and the screen got dark or bright.", a:"You clicked <b>Brightness</b> (the sun). Click it again and slide the bar back up."},
   {q:"The sound stopped working.", a:"Click the <b>speaker</b> icon. If it has a slash through it, click the speaker in the menu to un-mute, then slide the bar up."},
   {q:"A new icon appeared and I don't know what it is.", a:"Hover the mouse over it for a moment: a small label appears. Click it to look; you can't break anything."}
  ]
},
{ id:"first-look", emoji:"🖥️", cat:"Basics", title:"Your desktop: a first look", time:"5 min",
  blurb:"Where everything is, compared with Windows.",
  intro:"Your computer now runs <b>Fedora Kinoite</b> with the <b>KDE Plasma</b> desktop. It does the same jobs as Windows, with a few things in different places. You can't break anything by clicking around and looking.",
  steps:[
   {h:"Meet the bar along the bottom", p:"The long bar at the bottom of the screen is called the <b>panel</b> (Windows calls it the taskbar). The numbers in the picture below match the list underneath it.", img:"desktop-tour", cap:"Your desktop. Your colors and wallpaper may differ.",
    list:["<b>Application Launcher</b>: the Start button. Click it to find and open programs.","<b>Open programs</b>: every running program gets a button here. Click a button to switch to that program.","<b>System tray</b>: small icons for internet, sound and notifications. Click one to open its menu. <a href='#/g/tray-icons'>What does each icon do?</a>","<b>Clock</b>: click it to see a calendar.","<b>Desktop icons</b>: shortcuts and files on your desktop."],
    win:"The Start button is the <b>Application Launcher</b>, at the bottom left. The taskbar is called the <b>panel</b>."},
   {h:"Open a program", p:"Click the <b>Application Launcher</b> (bottom-left), then either click a program in the list or just <b>start typing its name</b>. Press <kbd>Enter</kbd> to open the top result.", img:"launcher", cap:"The launcher. Typing in the search box is the fastest way to find anything.", tip:"Can't find a program? Type part of its name, such as “meet” or “print”. Search looks through programs, settings and files."},
   {h:"Move, close and resize windows", p:"Every program opens in a <b>window</b> with a title bar on top. Drag the title bar to move it. The buttons at the top right of the title bar close, maximize, or minimize the window. You can also double-click the title bar to make it fill the screen.", win:"Windows work almost exactly the same as in Windows."},
   {h:"Switch between open programs", p:"Click its button on the panel, or hold <kbd>Alt</kbd> and tap <kbd>Tab</kbd>. The same shortcut works in Windows."}
  ],
  fix:[{q:"I clicked something by accident and a window opened.", a:"Close it with the <b>X</b> at the top-right corner of its title bar. Nothing is lost."},{q:"The screen went dark or blank.", a:"Move the mouse or press any key. The screen dims to save power."}]
},
{ id:"touchpad", emoji:"👆", cat:"Basics", title:"Using your touchpad", time:"6 min",
  blurb:"Move, click, scroll, zoom and right-click with a modern touchpad.",
  intro:"The touchpad (the smooth rectangle under the keyboard) replaces the mouse. Modern touchpads understand <b>more than one finger</b>, so you can scroll and zoom the way you do on a phone. The gestures below work in most programs. <b>Practice in a web page</b>: it's a safe place to try them.",
  steps:[
   {h:"Move the pointer and click", p:"Slide <b>one finger</b> to move the pointer. To click, either <b>press down</b> on the touchpad until it clicks, or just <b>tap</b> it lightly if tap-to-click is on. Tap twice quickly to double-click.", img:"touchpad-gestures", cap:"The basic touchpad gestures.", win:"Clicking works just like on a Windows laptop."},
   {h:"Right-click", p:"Tap <b>two fingers</b> at once, or press down on the <b>bottom-right corner</b> of the touchpad. A menu of extra choices appears. This works on files, links and pictures.", tip:"If nothing happens, check the “Right-click” setting in the Settings step below."},
   {h:"Scroll", p:"Place <b>two fingers</b> on the touchpad and slide them up or down to scroll a web page or document. Slide sideways to scroll left and right.", tip:"If the page moves the <b>opposite</b> way to what you expect, turn <b>Natural scrolling</b> on or off in Settings."},
   {h:"Zoom in and out", p:"<b>Pinch</b>: put two fingers on the touchpad and move them <b>apart</b> to zoom in, or <b>together</b> to zoom out. This works in browsers, PDFs and photos. Another way is <kbd>Ctrl</kbd> and the <kbd>+</kbd> or <kbd>-</kbd> key."},
   {h:"Drag and select", p:"To select text or move a window: <b>tap, then tap again and keep your finger down</b>, and slide. Lift to let go. Or press down with one finger and slide with another. For a <b>window</b>, you can also hold the left press on its title bar and slide."},
   {h:"Swipe back and forward in the browser", p:"In Firefox and Brave you can usually swipe <b>left or right with two fingers</b> to go back or forward a page. If it doesn't work, the browser's own <kbd>Alt</kbd>+<kbd>←</kbd> and <kbd>Alt</kbd>+<kbd>→</kbd> keys always do."},
   {h:"Multi-finger swipes", p:"Swiping with <b>three or four fingers</b> can show all your open windows or switch between desktops. The exact swipe depends on your computer's version, so look at <b>Settings → Mouse &amp; Touchpad → Touchpad</b> or <b>Gestures</b> for what's available. They're a bonus; you never need them.", tip:"A palm resting on the pad can cause stray clicks. Keep <b>Disable while typing</b> switched on."},
   {h:"Change how it behaves", p:"Open <b>Application Launcher → Settings → Mouse &amp; Touchpad → Touchpad</b>. Switch <b>Tap to click</b>, <b>Natural scrolling</b> and the right-click option on or off, and slide <b>Pointer speed</b> to make the pointer faster or slower.", img:"touchpad-settings", cap:"System Settings → Touchpad."}
  ],
  fix:[
   {q:"The pointer jumps around while I type.", a:"Your palm is touching the pad. Turn on <b>Disable while typing</b> in the touchpad settings, and keep your hands slightly raised."},
   {q:"The pointer is too fast or too slow.", a:"Change <b>Pointer speed</b> in Settings → Mouse &amp; Touchpad → Touchpad."},
   {q:"The touchpad stopped responding.", a:"Check whether a keyboard key turned it off (a key with a touchpad picture, often on the <kbd>F</kbd> row; you may need <kbd>Fn</kbd> with it). If it still won't work, restart the computer. A USB or Bluetooth <b>mouse</b> will work in the meantime."},
   {q:"A tap keeps clicking by accident.", a:"Turn <b>Tap to click</b> off in Settings. Then you can click only by pressing down."}
  ]
},
{ id:"internet", emoji:"📶", cat:"Everyday", title:"Check and fix your internet connection", time:"5 min",
  blurb:"See whether you're online, join Wi-Fi, and what to try when it isn't working.",
  intro:"Most internet problems are fixed by one of the steps below. Do them in order and stop as soon as it works. Not sure what's wrong? Use the <a href='#/fix/internet'>Internet Troubleshooter</a>, which asks questions and points to the right step.",
  steps:[
   {h:"Look at the network icon", p:"Find the small <b>network icon</b> in the system tray at the bottom-right, next to the clock. It's usually a Wi-Fi wave symbol. <b>A plain wave means connected.</b> An icon with an <b>×</b> or a question mark means it is not connected. <b>The Wi-Fi icon looks like curved lines (a fan), not the sun.</b> See <a href='#/g/tray-icons'>The little icons</a>.", img:"desktop-tour", cap:"The network icon is the first small round icon in the tray at the bottom-right (number 3)."},
   {h:"Try a website", p:"Open <b>Firefox</b> or <b>Brave</b> and visit a website such as <code>wikipedia.org</code>. If it loads, your internet is working. If you see “No internet” or “Unable to connect”, continue below.", tip:"One website not loading doesn't always mean the internet is down. Try a second site before you troubleshoot."},
   {h:"Open the Wi-Fi list", p:"Click the network icon in the tray. A list of nearby Wi-Fi networks appears, and your current one is highlighted at the top.", img:"wifi-menu", cap:"Click the network icon to see your Wi-Fi list."},
   {h:"Join a Wi-Fi network", p:"(At home you have two: <b>Black Pearl</b> for everyday use and <b>FishHeadCove</b> for printing. See <a href='#/g/switch-network'>Switching networks</a>.) Click your home network's name (the one on the sticker on your router). Click <b>Connect</b>. Type the password and click <b>Connect</b> or press <kbd>Enter</kbd>. Wait a few seconds for the word <b>Connected</b>.", tip:"Wi-Fi passwords are case-sensitive: capital and small letters matter. Click the little <b>eye</b> icon in the password box to see what you typed.", win:"In Windows you clicked the Wi-Fi icon in the same corner of the screen. This works the same way."},
   {h:"Make sure Wi-Fi is switched on", p:"If you see no networks at all, open <b>Application Launcher → Settings → Wi-Fi &amp; Networking</b> and make sure the Wi-Fi switch is <b>on</b>. Laptops sometimes have a keyboard key (a plane or antenna symbol) that turns Wi-Fi off. Press it once and look again.", img:"settings-wifi", cap:"System Settings → Wi-Fi & Networking."},
   {h:"Restart your router", p:"Unplug the router's power cord, <b>wait a full 30 seconds</b>, then plug it back in. Wait about 2 minutes while its lights settle, then try a website again. This fixes most problems.", warn:"You only need to restart the router, not the computer. Don't press the router's tiny Reset button. That erases its settings."},
   {h:"Forget the network and rejoin", p:"If you can see your network but it won't connect, open <b>Settings → Wi-Fi &amp; Networking → Wi-Fi</b>, click your network, choose <b>Forget</b> (or the gear icon → remove), then join it again and re-enter the password."},
   {h:"Restart the computer", p:"As a last step, restart the computer: Application Launcher → <b>Leave → Restart</b>. See <a href='#/g/power'>Shutting down and restarting</a>."}
  ],
  fix:[
   {q:"Wi-Fi says “Connected” but websites won't load.", a:"The router may be online but its internet has stopped. Restart the router (step 6). If it's still down after 5 minutes, check whether your phone gets internet over the same Wi-Fi. If the phone is also offline, call your internet provider."},
   {q:"It asks for a password again and again.", a:"The password is probably mistyped. Use the eye icon to check it, or choose <b>Forget</b> and join again."},
   {q:"My Wi-Fi isn't in the list.", a:"Move closer to the router, turn Wi-Fi off and on in Settings, and restart the router. A hidden network needs <b>Connect to hidden network</b> and the exact name."}
  ]
},
{ id:"switch-network", emoji:"🔀", cat:"Everyday", title:"Switching Wi-Fi networks: Black Pearl and FishHeadCove", time:"4 min",
  blurb:"Move to the printer's network before printing, then switch back.",
  intro:"Your home has <b>two Wi-Fi networks</b>. <b>Black Pearl</b> is the Wi-Fi mesh network, and it's the one your computer normally uses. <b>FishHeadCove</b> is the main router's network, and <b>the printer is connected to FishHeadCove</b>. The computer can only find the printer when it's on the same network, so <b>to print, switch to FishHeadCove</b>.",
  table:{head:["Network","What it is","When to use it"],rows:[["<b>Black Pearl</b>","Wi-Fi mesh network","Everyday use, with the best coverage around the house"],["<b>FishHeadCove</b>","Main router, where the printer is connected","<b>Whenever you want to print</b>"]]},
  steps:[
   {h:"See which network you're on now", p:"Click the <b>network icon</b> in the tray (bottom-right, by the clock). The network you're using is at the top, marked <b>Connected</b>.", img:"switch-network", cap:"Black Pearl is connected. FishHeadCove is the one to click when you want to print."},
   {h:"Switch to FishHeadCove", p:"In the list, click <b>FishHeadCove</b>, then click <b>Connect</b>. If it asks for a password, type it and press <kbd>Enter</kbd>. After a few seconds <b>FishHeadCove</b> shows <b>Connected</b>. The computer remembers the password, so next time it won't ask.", tip:"The password is on the sticker on the main router. Click the little <b>eye</b> icon to check what you typed."},
   {h:"Print", p:"Now print as usual: press <kbd>Ctrl</kbd>+<kbd>P</kbd>, check the printer name and click <b>Print</b>. See <a href='#/g/printer'>Connect to a printer and print</a>. If the printer isn't listed, give it a minute, then click <b>Add Printer…</b> again."},
   {h:"Switch back to Black Pearl when you're done", p:"Click the network icon again, click <b>Black Pearl</b> and then <b>Connect</b>. The internet works on both networks, but the mesh network normally gives the better signal around the house, which helps with video calls.", warn:"Remember to switch back before a video call. Go to the mesh network (<b>Black Pearl</b>) for the steadiest connection."},
   {h:"If the computer switches back by itself", p:"The computer may jump to the network with the stronger signal. If it does that while you're printing, click <b>FishHeadCove</b> again and wait for <b>Connected</b> before printing, and stay close to the main router while the page prints."}
  ],
  fix:[
   {q:"I don't see FishHeadCove in the list.", a:"Move closer to the main router: its signal may be weaker than the mesh's in some rooms. Then turn Wi-Fi off and on in the tray menu, or restart the computer."},
   {q:"I'm on FishHeadCove but the printer still isn't found.", a:"Check the printer is switched on and that its Wi-Fi light isn't blinking (blinking often means it's lost its network). Switch the printer off and on, wait a minute, then click <b>Add Printer…</b> in <a href='#/g/printer'>Printers</a> again."},
   {q:"It keeps asking for the password.", a:"The password is probably mistyped. Use the eye icon to check. If it still fails, click the network, choose <b>Forget</b>, then join again."},
   {q:"The internet stopped after I switched.", a:"Check you see <b>Connected</b> beside the network. If you do, restart the router for 30 seconds and try again, or go back to Black Pearl. The <a href='#/fix/internet'>Internet troubleshooter</a> can help."}
  ]
},
{ id:"printer", emoji:"🖨️", cat:"Everyday", title:"Connect to a printer and print", time:"10 min",
  blurb:"Add a Wi-Fi or USB printer, print a test page, and print from any program.",
  intro:"Most modern printers are found automatically. Choose the part below that matches your printer. <b>Before you start:</b> turn the printer on. For a Wi-Fi printer, it must be on the <b>same Wi-Fi network</b> as the computer. <b>In this house the printer is on <i>FishHeadCove</i>, so switch the computer to FishHeadCove first.</b> See <a href='#/g/switch-network'>Switching Wi-Fi networks</a>.",
  steps:[
   {h:"First, join the printer's network (FishHeadCove)", p:"The printer is connected to <b>FishHeadCove</b>. Click the network icon in the tray and make sure the computer is connected to <b>FishHeadCove</b>, not Black Pearl. If you're not sure how, see <a href='#/g/switch-network'>Switching Wi-Fi networks</a>.", warn:"Skipping this step is the most common reason the printer cannot be found."},
   {h:"Open the Printers settings", p:"Application Launcher → <b>Settings</b> → <b>Printers</b>. You can also open the launcher and type <b>printers</b>.", img:"printers-settings", cap:"Printers page. Your printer appears here once it's added."},
   {h:"USB printer: plug it in", p:"Connect the printer's USB cable to the computer and switch the printer on. In 10–30 seconds a notification may say a new printer was found, and it often sets itself up. If it appears in the Printers list, skip to “Print a test page”."},
   {h:"Wi-Fi printer: click Add Printer", p:"On the Printers page click <b>Add Printer…</b> (callout 2 in the picture above). A list of printers the computer can see appears. Click yours. It's usually named with the brand and model, and may say “network”.", img:"add-printer", cap:"Pick your printer from the list, then click Add."},
   {h:"Finish adding it", p:"Click <b>Add</b>. If you're asked to choose a driver or “Driverless / IPP Everywhere”, pick the recommended or <b>IPP Everywhere</b> option. Wait for your printer's name to show in the Printers list.", tip:"If your printer isn't listed, make sure it's on the same Wi-Fi, switch it off and on, and click <b>Add Printer…</b> again. Printer manufacturers' names for the Wi-Fi setting vary, so you can also look for “Wireless” or “Wi-Fi” in the printer's own menu."},
   {h:"Print a test page", p:"On the Printers page, click your printer, then <b>Print Test Page</b>. If a page comes out, setup is done!", win:"Same idea as “Print a test page” in Windows printer properties."},
   {h:"Print from any program", p:"In any program (documents, browser, PDF viewer), press <kbd>Ctrl</kbd>+<kbd>P</kbd> or use <b>File → Print</b>. Check the printer name at the top, choose how many copies and which pages, then click <b>Print</b>.", img:"print-dialog", cap:"The Print window. It looks much the same in every program.", tip:"Use <b>Print Preview</b> or the page picture first to avoid wasting paper."},
   {h:"Pick your usual printer", p:"If you have more than one printer, right-click the one you want in the Printers list and choose <b>Set as Default</b>. Programs will then suggest that printer first."}
  ],
  fix:[
   {q:"I can't print, or the printer is not found.", a:"<b>Most likely the computer is on the wrong network.</b> The printer is on <b>FishHeadCove</b>, not Black Pearl. Switch networks, then try again: <a href='#/g/switch-network'>Switching Wi-Fi networks</a>."},
   {q:"The printer isn't in the list.", a:"Check it's on and on the same Wi-Fi (or plugged in by USB). Restart the printer and click <b>Add Printer…</b> again. Still nothing? Ask your helper to enter the printer's address manually (see the <a href='#/g/helper'>Helper page</a>)."},
   {q:"I clicked Print but nothing happened.", a:"Open the Printers page and look at your printer's status. If it says “Paused” or “Stopped”, choose <b>Resume</b>. Check the printer for paper jams, empty paper or ink. If there's a stuck job, cancel it and print again."},
   {q:"It prints blank or strange pages.", a:"Try another driver option for the same printer, or print from a different program to see if it's only one document."},
   {q:"The printer used to work, now it doesn't.", a:"Turn the printer off and on, then try again. If it still fails, remove it in Printers and add it again. Wi-Fi printers sometimes change their address after a router restart."}
  ]
},
{ id:"apps", emoji:"🧰", cat:"Everyday", title:"Your programs: what to use for what", time:"3 min",
  blurb:"A map of your apps compared with Windows programs.",
  intro:"Here is what you have and what it's for. Open any of them from the Application Launcher.",
  table:{head:["I want to…","Open this","Windows equivalent"],rows:[
    ["Browse the web","Firefox or Brave","Edge / Chrome"],
    ["Ask Gemini a question","Gemini (app)","Browser"],
    ["Video chat","Google Meet (app)","Teams / Zoom in a browser"],
    ["Write a letter or document","WordCraft or LibreOffice Writer","Microsoft Word"],
    ["Budgets or lists of numbers","GridCraft or LibreOffice Calc","Microsoft Excel"],
    ["Read or sign a PDF, merge or split pages","PDFCraft","Adobe Reader / Edge"],
    ["Presentations","LibreOffice Impress","PowerPoint"],
    ["Find my files","Dolphin","File Explorer"],
    ["Change settings","System Settings","Settings / Control Panel"],
    ["Install an app","Discover","Microsoft Store"],
    ["Take a screenshot","Spectacle","Snipping Tool"]]},
  steps:[{h:"Opening a Word or Excel file", p:"Files from other people ending in <b>.docx</b> (Word), <b>.xlsx</b> (Excel) or <b>.pptx</b> (PowerPoint) open fine. <b>Double-click</b> the file. If it asks which program to use, choose WordCraft or LibreOffice for documents and GridCraft or LibreOffice for spreadsheets. When you save, choose to <b>keep the same format</b> if you plan to send it back to a Windows user."},
         {h:"Not sure which to use?", p:"Both work. <b>LibreOffice</b> is the long-established suite with the most features. <b>WordCraft, GridCraft and PDFCraft</b> are newer and look more like Microsoft Office, but they're still in development, so unusual formatting may not look exactly right. For an important document, save it in <b>.docx</b>, and keep a copy."}]
},
{ id:"wordcraft", emoji:"📝", cat:"Documents", title:"WordCraft: write and save documents", time:"10 min",
  blurb:"The Word-like writing program: type, format, save, print and make a PDF.",
  intro:"<b>WordCraft</b> works much like Microsoft Word, with the same <b>ribbon</b> across the top and the same page layout. It opens and saves <b>.docx</b> files. It is a newer, still-developing program, so if something looks off, you can always open the same file in LibreOffice Writer.",
  steps:[
   {h:"Open WordCraft", p:"Application Launcher → type <b>WordCraft</b> → <kbd>Enter</kbd>. A blank document opens.", img:"wordcraft", cap:"WordCraft. The ribbon tabs are along the top; the page is in the middle."},
   {h:"Type and format text", p:"Click the page and type. To change text, <b>select it</b> (drag across it with the mouse), then use the <b>Home</b> tab. <b>B</b> makes it bold, <i>I</i> italic, and the font and size boxes change the look.", win:"The ribbon and keyboard shortcuts are the same as in Word: <kbd>Ctrl</kbd>+<kbd>B</kbd> bold, <kbd>Ctrl</kbd>+<kbd>C</kbd> copy, <kbd>Ctrl</kbd>+<kbd>V</kbd> paste, <kbd>Ctrl</kbd>+<kbd>Z</kbd> undo."},
   {h:"Save your document", p:"Press <kbd>Ctrl</kbd>+<kbd>S</kbd>. The first time, give it a name and choose a folder (try <b>Documents</b>). Leave the type as <b>.docx</b> unless you're told otherwise.", tip:"Save often. A habit of pressing <kbd>Ctrl</kbd>+<kbd>S</kbd> every few minutes costs nothing."},
   {h:"Print", p:"Press <kbd>Ctrl</kbd>+<kbd>P</kbd>, check the printer and pages, then click <b>Print</b>. See <a href='#/g/printer'>Connect to a printer</a> if no printer is listed."},
   {h:"Save as a PDF to email", p:"Use <b>File → Export → PDF</b> (or “Save as PDF”). PDFs look the same on any computer, which makes them ideal for sending."},
   {h:"Open a document you saved before", p:"Press <kbd>Ctrl</kbd>+<kbd>O</kbd>, or use <b>File → Open</b>, then choose the file. You can also double-click it in <b>Dolphin</b> (the file manager)."}
  ],
  fix:[{q:"A button isn't where this guide says.", a:"These programs update often. Search the ribbon's <b>Search/Command</b> box if there is one, or look in the <b>File</b> menu."},
       {q:"The document looks different from how a Windows user sent it.", a:"Open the same file in <b>LibreOffice Writer</b> to compare. Fonts missing on this computer cause most differences."},
       {q:"The program froze.", a:"Wait a minute. If nothing changes, see <a href='#/g/power'>If a program is stuck</a>."}]
},
{ id:"gridcraft", emoji:"📊", cat:"Documents", title:"GridCraft: spreadsheets", time:"10 min",
  blurb:"Budgets, lists and simple sums.",
  intro:"<b>GridCraft</b> is the Excel-like spreadsheet program. It reads and writes <b>.xlsx</b> files. A spreadsheet is a grid of <b>cells</b>: columns are letters (A, B, C…), rows are numbers (1, 2, 3…), so the first cell is <b>A1</b>.",
  steps:[
   {h:"Open GridCraft", p:"Application Launcher → type <b>GridCraft</b> → <kbd>Enter</kbd>.", img:"gridcraft", cap:"GridCraft with a tiny budget. The long box at the top is the formula bar."},
   {h:"Type in a cell", p:"Click a cell and type. Press <kbd>Enter</kbd> to move down, <kbd>Tab</kbd> to move right."},
   {h:"Add numbers automatically", p:"To add up a column, click the empty cell below the numbers and type <code>=SUM(</code>, then drag across the numbers, type <code>)</code> and press <kbd>Enter</kbd>. Example: <code>=SUM(B2:B4)</code>.", win:"Formulas and functions are the same as Excel: start with =, then SUM, AVERAGE and so on."},
   {h:"Make it readable", p:"Select cells and use the <b>Home</b> tab to make text bold, add colors, or format numbers as money."},
   {h:"Save, print or share", p:"<kbd>Ctrl</kbd>+<kbd>S</kbd> saves (use the <b>.xlsx</b> type for Excel users). <kbd>Ctrl</kbd>+<kbd>P</kbd> prints."}
  ],
  fix:[{q:"A formula shows #NAME? or an error.", a:"Check it starts with <b>=</b> and the brackets are paired. Click the cell and look at the formula bar."},{q:"Numbers appear as ####.", a:"The column is too narrow. Double-click the line between the column letters to widen it."}]
},
{ id:"pdfcraft", emoji:"📄", cat:"Documents", title:"PDFCraft: read, combine and organize PDFs", time:"8 min",
  blurb:"Open PDFs, rearrange pages, merge or split files.",
  intro:"A <b>PDF</b> is a document that looks the same everywhere (bills, forms, tickets). <b>PDFCraft</b> lets you read them and also reorder, delete, combine and split pages. It's an early version, so keep an original copy of important files.",
  steps:[
   {h:"Open a PDF", p:"Double-click the PDF in Dolphin, or open PDFCraft and use <b>File → Open</b>.", img:"pdfcraft", cap:"PDFCraft in “Organize” view: each page is a card."},
   {h:"Read and search", p:"Scroll or use the arrow keys. Press <kbd>Ctrl</kbd>+<kbd>F</kbd> to find a word."},
   {h:"Reorder, rotate or delete pages", p:"Open the <b>Organize</b> tab. Click a page card, then use <b>Rotate</b> or <b>Delete</b>, or drag pages into a new order."},
   {h:"Combine two PDFs into one", p:"Choose <b>Combine…</b>, add the files in the order you want, and save the result with a <b>new name</b>."},
   {h:"Always save as a copy", p:"Use <b>File → Save As</b> and add something like “-edited” to the name, so the original is safe.", warn:"Press <kbd>Ctrl</kbd>+<kbd>Z</kbd> to undo a mistake before saving."}
  ],
  fix:[{q:"A PDF asks for a password.", a:"It was locked by whoever made it. Ask them for the password."},{q:"Can I type into a PDF form?", a:"Yes for fill-in forms. Click a field and type. If the form won't let you, try opening it in <b>Firefox</b> or <b>Brave</b>, which also fill PDF forms."}]
},
{ id:"libreoffice", emoji:"📚", cat:"Documents", title:"LibreOffice basics", time:"8 min",
  blurb:"Writer, Calc and Impress: the long-established office suite.",
  intro:"<b>LibreOffice</b> is a full office suite: <b>Writer</b> (documents), <b>Calc</b> (spreadsheets) and <b>Impress</b> (slideshows). It opens Word, Excel and PowerPoint files.",
  steps:[
   {h:"Open it", p:"Application Launcher → type <b>LibreOffice</b>. Choose Writer, Calc or Impress from the start screen.", img:"libreoffice", cap:"LibreOffice Writer: menus along the top, toolbar below."},
   {h:"Save in the format you need", p:"<kbd>Ctrl</kbd>+<kbd>S</kbd>. To share with a Word user, in the Save window choose the file type <b>Word 2007-365 (.docx)</b>. If LibreOffice asks “Use Word 2007-365!”, click that button.", win:"Choosing the file type in the Save window is like “Save as type” in Windows."},
   {h:"Make a PDF", p:"<b>File → Export as → Export as PDF…</b>, then click <b>Export</b>."},
   {h:"Spelling and undo", p:"A red wavy line is a possible spelling mistake. Right-click it for suggestions. <kbd>Ctrl</kbd>+<kbd>Z</kbd> undoes the last change."}
  ]
},
{ id:"browsers", emoji:"🌐", cat:"Everyday", title:"Firefox and Brave: browsing the web", time:"7 min",
  blurb:"Open sites, bookmarks, downloads, and which browser to use for what.",
  intro:"You have two browsers. They work alike: type an address or search at the top. <b>Firefox</b> is a good everyday choice. <b>Brave</b> is where your Gemini and Google Meet apps live.",
  steps:[
   {h:"Open a website", p:"Click the bar at the top, type a web address (like <code>weather.com</code>) or words to search for, then press <kbd>Enter</kbd>."},
   {h:"Tabs", p:"Each site can open in its own <b>tab</b> at the top. <kbd>Ctrl</kbd>+<kbd>T</kbd> opens a new tab. <kbd>Ctrl</kbd>+<kbd>W</kbd> closes the current one. <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>T</kbd> brings back one you closed by accident."},
   {h:"Bookmarks (favorites)", p:"Press <kbd>Ctrl</kbd>+<kbd>D</kbd> to save the page you're on. <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>O</kbd> shows all your bookmarks."},
   {h:"Find a downloaded file", p:"Downloads go to the <b>Downloads</b> folder. In the browser, press <kbd>Ctrl</kbd>+<kbd>J</kbd> to see the list and click a file to open it. See <a href='#/g/files'>Files</a>."},
   {h:"Zoom in if text is small", p:"Hold <kbd>Ctrl</kbd> and press <kbd>+</kbd> to make it bigger, <kbd>-</kbd> to make it smaller, and <kbd>0</kbd> to reset."},
   {h:"Passwords", p:"When the browser offers to <b>save a password</b>, say yes for sites you trust. It will fill it in next time."}
  ]
},
{ id:"pwa", emoji:"✨", cat:"Everyday", title:"Gemini and Google Meet apps", time:"6 min",
  blurb:"Open them, find them, and reinstall them if they go missing.",
  intro:"Gemini and Google Meet are set up as <b>apps</b>. They look like their own programs but are really websites that open in their own windows. They need <b>internet</b> to work. You can't use them offline.",
  steps:[
   {h:"Open from the launcher", p:"Application Launcher → type <b>Gemini</b> or <b>Meet</b> → <kbd>Enter</kbd>. They're also listed under <b>Internet</b>.", img:"pwa-apps", cap:"Gemini and Google Meet in the app menu."},
   {h:"Keep them on your panel", p:"After opening an app, right-click its button on the bottom panel and choose <b>Pin to Task Manager</b>. You can now open it with one click."},
   {h:"If an app is missing: reinstall from Brave", p:"Open <b>Brave</b>, go to <code>gemini.google.com</code> (or <code>meet.google.com</code>), click the <b>menu (≡)</b> at the top-right, choose <b>Save and share → Install page as app…</b> and click <b>Install</b>.", img:"brave-install-app", cap:"Brave's menu has the install option."},
   {h:"Sign in", p:"If asked, sign in with your Google account. It will remember you next time."}
  ],
  fix:[{q:"The app opens but is blank.", a:"Check your internet (see <a href='#/g/internet'>Internet</a>), then close the app and open it again."},{q:"It says I'm signed out.", a:"Sign in again with your Google account email and password."}]
},
{ id:"videochat", emoji:"🎥", cat:"Everyday", title:"Video chat with Google Meet", time:"8 min",
  blurb:"Join a call, and make your camera, microphone and sound work.",
  intro:"Before an important call, do a quick <b>test</b>: open the Meet app and check that you can see yourself, hear sound and that the mic bar moves when you speak.",
  steps:[
   {h:"Join a call", p:"Open <b>Google Meet</b> from the launcher. Click the link someone sent you, or click <b>Join with a code</b> and type the code. Click <b>Join now</b>."},
   {h:"Allow camera and microphone", p:"The first time, the app asks to use your camera and microphone. Click <b>Allow</b>. If you clicked Block by mistake, click the little <b>icon at the left of the address bar</b> (or in the title area) and switch Camera and Microphone to <b>Allow</b>, then reload.", img:"meet-permissions", cap:"Click Allow when asked about your camera and microphone."},
   {h:"Controls during the call", p:"The controls at the bottom turn your microphone and camera on and off, share your screen, and hang up.", img:"meet-controls", cap:"Microphone, camera, share screen, leave call.", list:["<b>Microphone</b>: click to mute or unmute. A red slash means you're muted.","<b>Camera</b>: click to turn video on or off.","<b>Share screen</b>: show your screen to the other person.","<b>Red phone</b>: leave the call."]},
   {h:"Choose the right speakers and microphone", p:"If you can't hear anyone, or they can't hear you, open <b>Settings → Sound</b>. Under <b>Output</b> choose where sound should come out. Under <b>Input</b> choose your microphone. Speak: the level bar should move. See the <a href='#/fix/call'>Video call troubleshooter</a> for more.", img:"sound-settings", cap:"Settings → Sound: pick the speaker and microphone."},
   {h:"Connect a Bluetooth headset", p:"Turn the headset on in pairing mode. Then open <b>Settings → Bluetooth</b>, click <b>Add New Device</b>, pick your headset, and wait for <b>Connected</b>. Then choose it under Sound → Output and Input.", warn:"Some Bluetooth headsets sound worse or cut out when their microphone is used. If so, use the computer's built-in microphone with the headset for sound."}
  ],
  fix:[{q:"They can't see me.", a:"Make sure the camera button isn't crossed out, that no sticker or cover is on the lens, and that you allowed the camera. Close other programs using the camera."},
       {q:"There's an echo.", a:"Use headphones, or lower the speaker volume so the microphone doesn't pick it up."},
       {q:"Video is choppy.", a:"Check your internet, move closer to the router, and close extra browser tabs."}]
},
{ id:"files", emoji:"📁", cat:"Files", title:"Files and folders (Dolphin)", time:"8 min",
  blurb:"Find, open, copy, move, rename and zip files.",
  intro:"<b>Dolphin</b> is your file manager, like File Explorer in Windows. Open it from the launcher by typing <b>Dolphin</b> or <b>Files</b>.",
  steps:[
   {h:"The main places", p:"The left side lists <b>Places</b>: <b>Home</b> (everything of yours), <b>Documents</b>, <b>Downloads</b>, <b>Pictures</b>. Click a place to see what's inside.", img:"dolphin", cap:"Dolphin file manager. Callout 3 shows where USB drives appear.", win:"Your Home folder is like “This PC → C:\\Users\\You”. Downloads, Documents and Pictures are the same idea."},
   {h:"Open, copy and move", p:"<b>Double-click</b> to open a file or folder. <b>Right-click</b> a file for options like <b>Copy</b>, <b>Cut</b> (move), <b>Rename</b>, and <b>Move to Trash</b>. Then open the destination folder, right-click an empty area and choose <b>Paste</b>."},
   {h:"Find a file", p:"Click the magnifying glass in Dolphin (or press <kbd>Ctrl</kbd>+<kbd>F</kbd>) and type part of the file's name."},
   {h:"Get things back from the Trash", p:"The <b>Trash</b> is under Places. Right-click a file there and choose <b>Restore</b>."},
   {h:"Open a ZIP file", p:"A <b>.zip</b> is a bundle of files. Right-click it and choose <b>Extract → Extract archive here</b>. A folder with the files appears next to it."},
   {h:"Copy files to a USB drive", p:"Plug in the drive. Under <b>Removable Devices</b> on the left it appears. Drag files into it. <b>Always eject before unplugging</b>:", img:"usb-eject", cap:"Click the eject ⏏ button, then wait for the “safe to remove” message.", warn:"Unplugging without ejecting can damage files on the drive. Wait for the message, then pull it out."}
  ]
},
{ id:"screenshots", emoji:"📸", cat:"Files", title:"Take a screenshot", time:"3 min",
  blurb:"Capture the screen to show someone a problem.",
  intro:"A screenshot is a picture of your screen. It's useful when you ask a helper, “What does this message mean?”",
  steps:[
   {h:"Press the Print Screen key", p:"Press <kbd>Print Screen</kbd> (sometimes labeled <kbd>PrtSc</kbd>). The <b>Spectacle</b> screenshot tool opens.", img:"spectacle", cap:"Spectacle: choose what to capture, then click the button."},
   {h:"Choose what to capture", p:"Pick <b>Rectangular Region</b> to select part of the screen, or <b>Full Screen</b> to capture everything. Click and drag to choose the area."},
   {h:"Save or copy", p:"Pictures are saved in <b>Pictures → Screenshots</b>. Click <b>Copy to Clipboard</b> to paste it into an email or document with <kbd>Ctrl</kbd>+<kbd>V</kbd>.", win:"Spectacle is like the Windows Snipping Tool (<kbd>Win</kbd>+<kbd>Shift</kbd>+<kbd>S</kbd>)."}
  ]
},
{ id:"install", emoji:"🛍️", cat:"System", title:"Install apps and keep the computer updated", time:"8 min",
  blurb:"Using Discover, and how Kinoite's updates work.",
  intro:"Fedora Kinoite keeps the system in a protected state. Updates download in the background and take effect after a <b>restart</b>, which makes it hard for an update to damage anything. It's a safer design than Windows Update for everyday users.",
  steps:[
   {h:"Open Discover", p:"Application Launcher → <b>Discover</b>. It's the app store: Search for new programs or go to <b>Updates</b>.", img:"discover", cap:"Discover with updates waiting."},
   {h:"Install a program", p:"Type the name in <b>Search</b>, click the program, then <b>Install</b>. If more than one source is offered, <b>Flathub</b> (Flatpak) is a good choice.", tip:"Only install programs you actually need. Ask your helper if you're unsure whether something is safe."},
   {h:"Apply updates", p:"Open <b>Updates</b>. Click <b>Update All</b>. Some updates only finish after you restart, and Discover will say so with a <b>Restart</b> button.", win:"This is like Windows Update, but it never restarts unexpectedly. You choose when."},
   {h:"Restart when you're ready", p:"Save your work, close programs, then click <b>Restart</b> (or <b>Leave → Restart</b>). The first start after an update may take a little longer."},
   {h:"If something is wrong after an update", p:"Kinoite keeps the <b>previous version</b>. At startup, there's a menu with an older entry. Choose it and tell your helper. Details are on the <a href='#/g/helper'>Helper page</a>."}
  ]
},
{ id:"settings", emoji:"⚙️", cat:"System", title:"Common settings", time:"8 min",
  blurb:"Bigger text, brightness, sound, wallpaper, night mode.",
  intro:"Open <b>Application Launcher → Settings</b> (System Settings). Use the search box at the top-left. Type what you want, such as “scale”, “wallpaper” or “sound”.",
  steps:[
   {h:"Make everything bigger", p:"Go to <b>Display &amp; Monitor</b>. Drag the <b>Scale</b> slider to <b>125%</b> or <b>150%</b>, then click <b>Apply</b>.", img:"display-settings", cap:"Display settings: scale, brightness and night light."},
   {h:"Night light", p:"Turn on <b>Night Light</b> for warmer colors in the evening, which is easier on the eyes."},
   {h:"Sound and volume", p:"Use the speaker icon in the tray to change volume. In <b>Settings → Sound</b> you can choose outputs and inputs. See <a href='#/g/videochat'>Video chat</a>."},
   {h:"Change the wallpaper", p:"Right-click an empty part of the desktop → <b>Configure Desktop and Wallpaper…</b>, then pick a picture."},
   {h:"Mouse and touchpad", p:"In <b>Settings</b>, search “touchpad” or “mouse”. You can change speed, natural scrolling, and tap-to-click."},
   {h:"Keyboard language and layout", p:"Search “keyboard” in Settings. Add a language or layout there."}
  ]
},
{ id:"power", emoji:"⏻", cat:"System", title:"Shut down, restart, sleep, lock", time:"4 min",
  blurb:"Turn off properly, and what to do if a program freezes.",
  intro:"All power options are in one place: the <b>Leave</b> menu.",
  steps:[
   {h:"Find the power options", p:"Click the <b>Application Launcher</b>, then <b>Leave</b>.", img:"leave-menu", cap:"Lock, Sleep, Restart and Shut Down."},
   {h:"What each one does", p:"", list:["<b>Lock</b>: keeps your session but needs your password. Same as <kbd>Win</kbd>+<kbd>L</kbd> (the <kbd>Meta</kbd>+<kbd>L</kbd> shortcut).","<b>Sleep</b>: saves power but leaves your programs open.","<b>Restart</b>: turns off and back on. Use it after updates or if something is acting odd.","<b>Shut Down</b>: turns the computer fully off. Do this at the end of the day if you like."]},
   {h:"If a program is stuck", p:"Wait one minute. If it still won't respond, click its <b>close (X)</b> button. A message may offer to <b>Force Quit</b>. Click it. Alternatively press <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>Esc</kbd>, then click the stuck window to close it.", warn:"If the whole screen and mouse are frozen for more than 2 minutes, hold the power button for 5 seconds to turn off, then turn it back on."}
  ]
},
{ id:"helper", emoji:"🛠️", cat:"Help", title:"Helper page (for the person who set this up)", time:"reference",
  blurb:"Terminal commands and notes for the person supporting this computer.",
  intro:"This page is for a more technical helper. It uses the terminal (<b>Konsole</b>).",
  code:[
   {t:"Update the system and restart", c:"rpm-ostree upgrade\nsystemctl reboot"},
   {t:"See current and previous system versions (rollback)", c:"rpm-ostree status\nrpm-ostree rollback   # then reboot"},
   {t:"Check network from the command line", c:"nmcli device status\nnmcli device wifi list\nping -c 3 1.1.1.1\nping -c 3 example.com"},
   {t:"Add a printer by address (CUPS web UI)", c:"# In a browser:\nhttp://localhost:631/admin\n# Add Printer → Internet Printing Protocol (ipp) → ipp://PRINTER-IP/ipp/print"},
   {t:"List printers and jobs", c:"lpstat -p -d\nlpstat -o"},
   {t:"Add the ArtCraft Flatpak repo and apps (user level)", c:"flatpak remote-add --user --if-not-exists artcraft-oci https://getartcraft.com/artcraft-oci.flatpakrepo\nflatpak remote-ls artcraft-oci\nflatpak install --user artcraft-oci ai.storyteller.pdfcraft"},
   {t:"Audio and camera checks", c:"wpctl status\narecord -l\nls /dev/video*"},
   {t:"Installed Flatpaks / update all", c:"flatpak list\nflatpak update -y"}
  ],
  steps:[{h:"Notes", p:"Kinoite is an image-based system. Prefer Flatpak apps (Discover) over layering RPMs with <code>rpm-ostree install</code>. Layered packages slow updates and require a reboot. The Craft apps are marked in development or early alpha upstream. Keep LibreOffice installed as a fallback. Source: getartcraft.com/apps and /linux."}]
}
];

/* Troubleshooters: tree of questions. */
window.TREES = {
 internet:{title:"Internet troubleshooter",start:"a",nodes:{
  a:{q:"Is there an <b>×</b> or question mark on the network icon (bottom-right)?",y:"b",n:"c"},
  b:{q:"Do you see a list of Wi-Fi networks when you click that icon?",y:"d",n:"e"},
  c:{q:"Does a website like wikipedia.org load?",y:{done:"Your internet is working. If just one site fails, the problem is that site, not your computer."},n:"f"},
  d:{q:"Is your home network in the list?",y:{fix:"Click your network, then <b>Connect</b> and enter the password. See <a href='#/g/internet'>step 4 in the Internet guide</a>."},n:{fix:"Move closer to the router and restart it (unplug 30 seconds). Then look again."}},
  e:{q:"Is Wi-Fi turned on in Settings → Wi-Fi &amp; Networking?",y:{fix:"Restart the computer: Leave → Restart. If still empty, restart the router."},n:{fix:"Switch Wi-Fi on in Settings, or press the laptop's Wi-Fi/airplane key."}},
  f:{q:"Does your phone work on the same Wi-Fi?",y:{fix:"Open the Wi-Fi list, choose <b>Forget</b> on your network, then join again. Restart the computer if that fails."},n:{fix:"The router or provider is the problem. Restart the router (30 seconds unplugged). If it's still down in 5 minutes, call the internet provider."}}
 }},
 call:{title:"Video call troubleshooter",start:"a",nodes:{
  a:{q:"What's the problem?",opts:[["I can't hear them","b"],["They can't hear me","c"],["They can't see me","d"],["The call is choppy or freezing","e"]]},
  b:{q:"Is the volume turned up (tray speaker icon) and not muted?",y:"b2",n:{fix:"Click the speaker icon in the tray and raise the volume. Un-mute if there's a slash."}},
  b2:{q:"In Settings → Sound, is the right speaker/headset selected under Output?",y:{fix:"Click <b>Test Speakers</b>. If you hear nothing, restart the call. Ask the other person to check their mic."},n:{fix:"Pick your speakers or headset in Settings → Sound → Output."}},
  c:{q:"Is the microphone button in Meet <b>not</b> crossed out?",y:"c2",n:{fix:"Click the microphone button to unmute."}},
  c2:{q:"Does the level bar in Settings → Sound → Input move when you talk?",y:{fix:"Reload the Meet page. Check permissions: click the icon left of the address and set Microphone to Allow."},n:{fix:"Choose the right microphone under Input. For a headset, make sure it's connected, then try again."}},
  d:{q:"Is the camera button in Meet <b>not</b> crossed out?",y:"d2",n:{fix:"Click the camera button to turn it on."}},
  d2:{q:"Do you see yourself in the preview?",y:{fix:"Your camera works. Ask the other person to refresh their call."},n:{fix:"Check the camera cover is open, allow the camera in the browser permission icon, and close other programs that use the camera."}},
  e:{q:"Do other websites feel slow too?",y:{fix:"Run the <a href='#/fix/internet'>Internet troubleshooter</a>. Move closer to the router."},n:{fix:"Close other tabs and programs. Turn off your camera to use less data. Restart the Meet app."}}
 }}
};

window.GLOSSARY = [
 ["Application Launcher","The Start button, bottom-left."],["Panel","The bar along the bottom (taskbar)."],["System tray","The small icons at the bottom-right: internet, sound, notifications."],
 ["Dolphin","The file manager (File Explorer)."],["Discover","The app store (Microsoft Store)."],["System Settings","Where all settings live (Settings/Control Panel)."],
 ["Kinoite","The version of Fedora you have. It's safer: updates apply after a restart."],["KDE Plasma","The desktop: the windows, panel and menus you see."],["Flatpak","A safe way programs are packaged. Discover installs these."],
 ["Terminal / Konsole","A text window for typing commands. You rarely need it."],["PWA / App","A website installed so it opens in its own window (like Gemini and Meet)."],["Touchpad","The smooth rectangle that moves the pointer. It understands several fingers."],["Router","The box that gives your home Wi-Fi."],["Mesh network","Several Wi-Fi boxes working together to cover the whole house. At home: Black Pearl."],
 ["Driver","Software that lets the computer talk to a device such as a printer."],["Sleep","Low-power mode; programs stay open."],["Restart","Turn off and on again; applies updates."],
 ["Ribbon","The row of tabs and buttons across the top of Word-style programs."],["Extract","Take files out of a ZIP file."],["Trash","The Recycle Bin."],["Meta / Super key","The Windows key on your keyboard."]
];
window.CHEAT = [
 ["Start menu","Application Launcher (or <kbd>Win</kbd> key)"],["Taskbar","Panel"],["File Explorer","Dolphin"],["Settings","System Settings"],["Microsoft Store","Discover"],["Recycle Bin","Trash"],["Touchpad right-click","Tap two fingers, or press the bottom-right corner"],["System tray icons (bottom-right)","The same place, but the pictures differ a little: <a href='#/g/tray-icons'>see them</a>"],["Task Manager (Ctrl+Shift+Esc)","<kbd>Ctrl</kbd>+<kbd>Esc</kbd>"],["Snipping Tool","Spectacle (<kbd>Print Screen</kbd>)"],
 ["Lock the screen (Win+L)","<kbd>Meta</kbd>+<kbd>L</kbd>"],["Switch windows (Alt+Tab)","<kbd>Alt</kbd>+<kbd>Tab</kbd> (same)"],["Copy, Cut, Paste","<kbd>Ctrl</kbd>+<kbd>C</kbd> / <kbd>X</kbd> / <kbd>V</kbd> (same)"],["Undo","<kbd>Ctrl</kbd>+<kbd>Z</kbd> (same)"],["Save, Print, Find","<kbd>Ctrl</kbd>+<kbd>S</kbd> / <kbd>P</kbd> / <kbd>F</kbd> (same)"],["Windows Update","Discover → Updates, then Restart"],["Control Panel → Printers","Settings → Printers"],["C: drive","Home folder"]
];
