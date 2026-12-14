#!/usr/bin/env python3
"""Generates the illustrated SVG mockups in ../img. Run: python3 tools/make_images.py
Replace any SVG with a real screenshot (same file name, .svg -> keep or edit the page's img path)."""
import os, html
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "img")
os.makedirs(OUT, exist_ok=True)
W, H = 800, 450
BG, WIN, ACC, DARK, MUTE, LINE = "#eff0f1", "#fcfcfc", "#3daee9", "#232629", "#7f8c8d", "#bdc3c7"
CALL = "#e8590c"

def e(s): return html.escape(str(s), quote=True)
class S:
    def __init__(s): s.p = []
    def add(s, x): s.p.append(x); return s
    def rect(s, x, y, w, h, fill=WIN, stroke=LINE, r=4, sw=1):
        return s.add(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>')
    def text(s, x, y, t, size=14, fill=DARK, weight="normal", anchor="start"):
        return s.add(f'<text x="{x}" y="{y}" font-size="{size}" fill="{fill}" font-weight="{weight}" text-anchor="{anchor}">{e(t)}</text>')
    def circle(s, x, y, r, fill=ACC, stroke="none"):
        return s.add(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{fill}" stroke="{stroke}"/>')
    def line(s, x1, y1, x2, y2, c=LINE, w=1):
        return s.add(f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{c}" stroke-width="{w}"/>')
    def btn(s, x, y, w, h, label, primary=False):
        s.rect(x, y, w, h, ACC if primary else "#e3e5e7", "#8e959a" if not primary else ACC, 4)
        return s.text(x + w / 2, y + h / 2 + 5, label, 13, "#fff" if primary else DARK, "normal", "middle")
    def window(s, x, y, w, h, title):
        s.rect(x, y, w, h, WIN, "#8e959a", 6)
        s.add(f'<path d="M{x} {y+6} a6 6 0 0 1 6 -6 h{w-12} a6 6 0 0 1 6 6 v22 h-{w} z" fill="#dfe2e5"/>')
        s.text(x + w / 2, y + 19, title, 13, DARK, "bold", "middle")
        for i, c in enumerate(["#f5c211", "#57e389", "#ed333b"]):
            s.circle(x + w - 16 - i * 18, y + 15, 5.5, c)
    def call(s, n, x, y):
        s.circle(x, y, 14, CALL, "#fff"); return s.text(x, y + 5, n, 15, "#fff", "bold", "middle")
    def icon(s, x, y, kind, size=26):
        c = {"net": "#3daee9", "vol": "#27ae60", "bat": "#f67400", "bell": "#8e44ad"}.get(kind, ACC)
        return s.circle(x, y, size / 2 - 2, c)
    def save(s, name, cap):
        svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" '
               f'font-family="Noto Sans, Segoe UI, Arial, sans-serif" role="img" aria-label="{e(cap)}">'
               f'<title>{e(cap)}</title>' + "".join(s.p) + "</svg>")
        open(os.path.join(OUT, name + ".svg"), "w").write(svg)


import math
def glyph(kind, cx=0, cy=0, k=1.0, col=DARK):
    """Returns SVG for a tray icon drawn around (0,0) in a ~24 unit box, placed at cx,cy and scaled by k."""
    st = f'fill="none" stroke="{col}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"'
    g = ""
    if kind == "wifi":
        for r in (6, 12, 18):
            a1, a2 = math.radians(-135), math.radians(-45)
            g += f'<path d="M{r*math.cos(a1):.1f} {9+r*math.sin(a1):.1f} A{r} {r} 0 0 1 {r*math.cos(a2):.1f} {9+r*math.sin(a2):.1f}" {st}/>'
        g += f'<circle cx="0" cy="9" r="2" fill="{col}"/>'
    elif kind == "volume":
        g = f'<polygon points="-11,-4 -6,-4 1,-10 1,10 -6,4 -11,4" fill="{col}"/><path d="M5 -5 A7 7 0 0 1 5 5" {st}/><path d="M8 -9 A12 12 0 0 1 8 9" {st}/>'
    elif kind == "battery":
        g = f'<rect x="-12" y="-6" width="21" height="12" rx="2" {st}/><rect x="9" y="-2.5" width="3" height="5" fill="{col}"/><rect x="-10" y="-4" width="13" height="8" fill="#27ae60"/>'
    elif kind == "brightness":
        g = f'<circle cx="0" cy="0" r="5" fill="{col}"/>' + "".join(f'<line x1="{8*math.cos(i*math.pi/4):.1f}" y1="{8*math.sin(i*math.pi/4):.1f}" x2="{12*math.cos(i*math.pi/4):.1f}" y2="{12*math.sin(i*math.pi/4):.1f}" {st}/>' for i in range(8))
    elif kind == "bluetooth":
        g = f'<path d="M-5 -5 L5 5 L0 10 L0 -10 L5 -5 L-5 5" {st}/>'
    elif kind == "bell":
        g = f'<path d="M-8 6 Q-8 4 -6 2 V-2 A6 6 0 0 1 6 -2 V2 Q8 4 8 6 Z" {st}/><circle cx="0" cy="9.5" r="2" fill="{col}"/>'
    elif kind == "clipboard":
        g = f'<rect x="-8" y="-8" width="16" height="19" rx="2" {st}/><rect x="-4" y="-11" width="8" height="5" rx="1" fill="{col}"/><line x1="-4" y1="0" x2="4" y2="0" {st}/><line x1="-4" y1="5" x2="4" y2="5" {st}/>'
    elif kind == "keyboard":
        g = f'<text x="0" y="6" font-size="17" font-weight="bold" fill="{col}" text-anchor="middle">us</text>'
    elif kind == "usb":
        g = f'<rect x="-7" y="-3" width="14" height="13" rx="2" {st}/><rect x="-4" y="-10" width="8" height="7" fill="{col}"/>'
    elif kind == "printer":
        g = f'<rect x="-6" y="-10" width="12" height="7" fill="#fff" stroke="{col}" stroke-width="2"/><rect x="-11" y="-3" width="22" height="10" rx="2" {st}/><rect x="-6" y="3" width="12" height="8" fill="#fff" stroke="{col}" stroke-width="2"/>'
    elif kind == "updates":
        g = f'<path d="M8 -3 A9 9 0 1 0 9 3" {st}/><polygon points="3,-8 11,-8 9,0" fill="{col}"/>'
    elif kind == "more":
        g = f'<path d="M-8 4 L0 -4 L8 4" {st}/>'
    elif kind == "clock":
        g = f'<text x="0" y="5" font-size="14" font-weight="bold" fill="{col}" text-anchor="middle">10:42</text>'
    return f'<g transform="translate({cx} {cy}) scale({k})">{g}</g>'

def desktop(clock="10:42", tray=True):
    s = S(); s.rect(0, 0, W, H, "#2b5a84", "none", 0)
    s.add(f'<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3b7bb8"/><stop offset="1" stop-color="#1c3f63"/></linearGradient></defs>')
    s.rect(0, 0, W, H, "url(#g)", "none", 0)
    # panel
    s.rect(0, H - 40, W, 40, BG, "#a0a5a9", 0)
    s.rect(8, H - 34, 28, 28, ACC, ACC, 6); s.text(22, H - 14, "▦", 16, "#fff", "bold", "middle")
    if tray:
        for i, kd in enumerate(["more", "bluetooth", "brightness", "battery", "volume", "wifi", "bell"]):
            s.add(glyph(kd, W - 250 + i * 30 + (0 if i < 6 else 0), H - 20, 0.72))
        s.text(W - 40, H - 17, clock, 13, DARK, "bold", "middle"); s.text(W - 40, H - 4, "Mon", 10, MUTE, "normal", "middle")
    return s

def tray_popup(s, x, y, w, h, title):
    s.rect(x, y, w, h, WIN, "#8e959a", 8); s.text(x + 14, y + 24, title, 15, DARK, "bold")

# 1 desktop tour
s = desktop(); s.window(150, 60, 420, 250, "Firefox")
s.rect(160, 98, 400, 28, "#fff"); s.text(172, 117, "https://www.example.com", 13, MUTE)
s.text(360, 210, "Your open program shows here", 14, MUTE, "normal", "middle")
s.rect(52, H - 34, 120, 28, "#d6ebf7", ACC, 5); s.text(112, H - 15, "Firefox", 13, DARK, "normal", "middle")
s.call(1, 22, H - 52); s.call(2, 112, H - 52); s.call(3, W - 100, H - 62); s.call(4, W - 40, H - 62)
s.rect(40, 40, 70, 70, "none", "#fff", 8); s.text(75, 80, "Home", 13, "#fff", "normal", "middle"); s.call(5, 118, 40)
s.save("desktop-tour", "The Fedora KDE desktop with numbered parts"); 

# 2 wifi popup
s = desktop(); tray_popup(s, 470, 140, 310, 250, "Wi-Fi networks")
for i, (n, st) in enumerate([("HomeWiFi-5G", "Connected"), ("HomeWiFi-2.4", ""), ("Neighbor_Net", "Secured"), ("CoffeeShop", "Open")]):
    yy = 175 + i * 48; s.rect(480, yy, 290, 40, "#d6ebf7" if i == 0 else "#f4f5f6", ACC if i == 0 else LINE)
    s.text(496, yy + 25, n, 14, DARK, "bold" if i == 0 else "normal"); s.text(760, yy + 25, st, 12, MUTE, "normal", "end")
s.call(1, W - 100, 400); s.call(2, 462, 232); s.call(3, 462, 280)
s.save("wifi-menu", "Wi-Fi list opened from the tray icon")

# 3 settings wifi
s = S(); s.rect(0, 0, W, H, "#cfd8e0", "none", 0); s.window(60, 25, 680, 400, "Wi-Fi & Networking — System Settings")
s.rect(61, 54, 190, 370, "#e6e8ea", "none", 0)
for i, n in enumerate(["Search…", "Wi-Fi & Networking", "Connections", "Bluetooth", "Printers", "Sound", "Display"]): 
    s.text(78, 90 + i * 34, n, 14, DARK, "bold" if i == 1 else "normal")
s.text(275, 90, "Wi-Fi", 18, DARK, "bold"); s.rect(275, 105, 440, 40, "#f4f5f6"); s.text(290, 130, "Wi-Fi is turned ON", 14)
s.rect(680, 113, 28, 24, ACC, ACC, 12)
for i, n in enumerate(["HomeWiFi-5G  — Connected", "HomeWiFi-2.4", "Neighbor_Net"]):
    s.rect(275, 160 + i * 46, 440, 38, "#fff"); s.text(290, 184 + i * 46, n, 14)
s.btn(610, 370, 105, 30, "Configure…")
s.call(1, 728, 125); s.call(2, 240, 119); s.call(3, 730, 179)
s.save("settings-wifi", "System Settings Wi-Fi page")

# 4 printers
s = S(); s.rect(0, 0, W, H, "#cfd8e0", "none", 0); s.window(60, 25, 680, 400, "Printers — System Settings")
s.rect(61, 54, 190, 370, "#e6e8ea", "none", 0)
for i, n in enumerate(["Search…", "Wi-Fi & Networking", "Bluetooth", "Printers", "Sound", "Display"]): s.text(78, 90 + i * 34, n, 14, DARK, "bold" if i == 3 else "normal")
s.text(275, 90, "Printers", 18, DARK, "bold")
s.rect(275, 105, 440, 70, "#fff"); s.text(295, 135, "Home Office Printer", 15, DARK, "bold"); s.text(295, 158, "Idle · Default printer", 12, MUTE)
s.btn(275, 190, 160, 32, "Add Printer…", True); s.btn(445, 190, 130, 32, "Print Test Page")
s.call(1, 240, 187); s.call(2, 270, 190); s.call(3, 590, 190); s.call(4, 725, 135)
s.save("printers-settings", "Printers page in System Settings")

# 5 add printer
s = S(); s.rect(0, 0, W, H, "#cfd8e0", "none", 0); s.window(130, 40, 540, 370, "Add a New Printer")
s.text(155, 90, "Choose your printer", 16, DARK, "bold")
for i, (n, t) in enumerate([("HP OfficeJet 3830 (network)", "Found on Wi-Fi"), ("Canon PIXMA (USB)", "Plugged in"), ("Enter address manually…", "")]):
    s.rect(155, 105 + i * 62, 490, 52, "#d6ebf7" if i == 0 else "#fff", ACC if i == 0 else LINE); s.text(172, 128 + i * 62, n, 14, DARK, "bold"); s.text(172, 146 + i * 62, t, 12, MUTE)
s.btn(555, 355, 90, 32, "Add", True); s.btn(455, 355, 90, 32, "Cancel")
s.call(1, 140, 131); s.call(2, 140, 255); s.call(3, 655, 371)
s.save("add-printer", "Add a New Printer dialog")

# 6 print dialog
s = S(); s.rect(0, 0, W, H, "#cfd8e0", "none", 0); s.window(150, 30, 500, 390, "Print")
s.text(175, 80, "Printer:", 14); s.rect(250, 62, 370, 28, "#fff"); s.text(262, 82, "Home Office Printer  ▾", 14)
s.text(175, 125, "Copies:", 14); s.rect(250, 107, 70, 28, "#fff"); s.text(262, 127, "1", 14)
s.text(175, 170, "Pages:", 14); s.circle(260, 166, 6, ACC); s.text(275, 171, "All", 14); s.circle(320, 166, 6, "#fff", LINE); s.text(335, 171, "Pages: 1-2", 14)
s.rect(175, 195, 150, 120, "#fff"); s.text(250, 260, "Preview", 13, MUTE, "normal", "middle")
s.btn(540, 370, 90, 32, "Print", True); s.btn(440, 370, 90, 32, "Cancel")
s.call(1, 640, 76); s.call(2, 335, 121); s.call(3, 640, 386)
s.save("print-dialog", "The Print window inside any program")

# 7 launcher
s = desktop(); s.rect(8, 130, 380, 280, WIN, "#8e959a", 8)
s.rect(20, 142, 356, 28, "#fff"); s.text(32, 162, "🔍  Type to search…", 13, MUTE)
for i, n in enumerate(["Firefox", "Brave", "Gemini", "Google Meet", "Dolphin (Files)", "Settings"]):
    s.rect(20, 182 + i * 34, 356, 30, "#d6ebf7" if i == 0 else "#f4f5f6", "none"); s.circle(38, 197 + i * 34, 10, ACC); s.text(58, 202 + i * 34, n, 14)
s.rect(8, 378 - 0, 380, 32, "#e6e8ea", LINE, 4); s.text(20, 399, "⏻  Leave", 13); s.text(110, 399, "Favorites   Applications   History", 12, MUTE)
s.call(1, 56, H - 20); s.call(2, 372, 156); s.call(3, 396, 400)
s.save("launcher", "The Application Launcher menu")

# 8 PWA apps
s = desktop(); s.window(120, 50, 560, 300, "Application Launcher: Internet")
for i, n in enumerate(["Gemini", "Google Meet", "Brave", "Firefox"]):
    xx = 150 + i * 125; s.rect(xx, 100, 100, 110, "#f4f5f6"); s.circle(xx + 50, 140, 26, ["#8e44ad", "#27ae60", "#e8590c", "#3daee9"][i]); s.text(xx + 50, 192, n, 13, DARK, "normal", "middle")
s.call(1, 200, 96); s.call(2, 325, 96)
s.save("pwa-apps", "Gemini and Google Meet found in the app menu")

# 9 browser permissions
s = S(); s.rect(0, 0, W, H, "#cfd8e0", "none", 0); s.window(60, 30, 680, 390, "Google Meet — Brave")
s.rect(70, 62, 660, 30, "#fff"); s.text(116, 82, "meet.google.com/abc-defg-hij", 13, DARK)
s.rect(76, 66, 30, 22, "#ffe9b0", "#f5c211", 11); s.text(91, 82, "🔒", 12, DARK, "middle")
s.rect(70, 100, 300, 140, "#fff", "#8e959a", 8); s.text(84, 124, "Meet wants to:", 13, DARK, "bold")
s.text(84, 150, "📷  Use your camera: Allow", 13); s.text(84, 178, "🎤  Use your microphone: Allow", 13)
s.btn(84, 196, 100, 28, "Allow", True); s.btn(194, 196, 100, 28, "Block")
s.rect(400, 120, 300, 200, "#222", "#222", 6); s.text(550, 225, "You (camera preview)", 13, "#aaa", "normal", "middle")
s.rect(480, 335, 140, 40, "#3c4043", "#3c4043", 20); s.text(550, 360, "🎤   📷   📞", 15, "#fff", "normal", "middle")
s.call(1, 91, 56 + 0); s.call(2, 210, 175 + 60); s.call(3, 550, 395)
s.save("meet-permissions", "Allowing camera and microphone in the browser")

# 10 sound
s = S(); s.rect(0, 0, W, H, "#cfd8e0", "none", 0); s.window(60, 25, 680, 400, "Sound — System Settings")
s.rect(61, 54, 190, 370, "#e6e8ea", "none", 0)
for i, n in enumerate(["Search…", "Wi-Fi & Networking", "Bluetooth", "Printers", "Sound", "Display"]): s.text(78, 90 + i * 34, n, 14, DARK, "bold" if i == 4 else "normal")
s.text(275, 90, "Output (speakers / headset)", 15, DARK, "bold")
s.rect(275, 100, 440, 36, "#d6ebf7", ACC); s.text(290, 124, "Built-in Audio Speakers", 14); s.rect(275, 143, 440, 36, "#fff"); s.text(290, 167, "Bluetooth Headset", 14)
s.text(275, 215, "Input (microphone)", 15, DARK, "bold"); s.rect(275, 225, 440, 36, "#d6ebf7", ACC); s.text(290, 249, "Built-in Microphone", 14)
s.rect(275, 275, 300, 10, "#ddd", "none", 5); s.rect(275, 275, 180, 10, "#27ae60", "none", 5); s.text(612, 285, "Moves when you talk", 12, MUTE)
s.btn(275, 310, 140, 30, "Test Speakers")
s.call(1, 262, 118); s.call(2, 262, 243); s.call(3, 590, 280); s.call(4, 430, 325)
s.save("sound-settings", "Sound page in System Settings")

# 11 dolphin
s = S(); s.rect(0, 0, W, H, "#cfd8e0", "none", 0); s.window(60, 25, 680, 400, "Downloads — Dolphin")
s.rect(61, 54, 170, 370, "#e6e8ea", "none", 0)
s.text(76, 80, "Places", 12, MUTE, "bold")
for i, n in enumerate(["🏠 Home", "🖥 Desktop", "📄 Documents", "⬇ Downloads", "🖼 Pictures"]): s.text(80, 108 + i * 30, n, 14, DARK, "bold" if i == 3 else "normal")
s.text(76, 270, "Removable Devices", 12, MUTE, "bold"); s.text(80, 296, "💾 USB Drive   ⏏", 14)
s.rect(240, 62, 480, 28, "#fff"); s.text(252, 82, "Home  ›  Downloads", 13)
for i, n in enumerate(["report.pdf", "photo.jpg", "letter.docx", "trip.zip"]):
    xx = 255 + i * 115; s.rect(xx, 115, 90, 90, "#f4f5f6"); s.text(xx + 45, 170, "📄", 28, DARK, "normal", "middle"); s.text(xx + 45, 222, n, 12, DARK, "normal", "middle")
s.call(1, 218, 175); s.call(2, 480, 77); s.call(3, 218, 296)
s.save("dolphin", "The Dolphin file manager")

# 12 usb eject
s = S(); s.rect(0, 0, W, H, "#cfd8e0", "none", 0); s.window(150, 70, 500, 300, "Dolphin")
s.rect(151, 100, 190, 270, "#e6e8ea", "none", 0); s.text(166, 126, "Removable Devices", 12, MUTE, "bold")
s.rect(158, 138, 176, 34, "#d6ebf7", ACC); s.text(170, 160, "💾 USB Drive", 14); s.rect(303, 145, 24, 22, "#fff", "#8e959a"); s.text(315, 162, "⏏", 14, DARK, "middle")
s.text(360, 140, "Your USB files appear here.", 14, MUTE)
s.rect(380, 250, 250, 90, "#fffbe6", "#f5c211", 8); s.text(395, 278, "Safe to remove hardware", 14, DARK, "bold"); s.text(395, 302, "“USB Drive” can now be unplugged.", 12)
s.call(1, 316, 126); s.call(2, 348, 156); s.call(3, 640, 252)
s.save("usb-eject", "Safely removing a USB drive")

# 13 spectacle
s = S(); s.rect(0, 0, W, H, "#cfd8e0", "none", 0); s.window(150, 70, 500, 300, "Spectacle")
s.rect(160, 105, 480, 90, "#f4f5f6"); s.text(176, 130, "Capture mode:   Rectangular Region  ▾", 14); s.text(176, 158, "Delay: 0 sec      ☐ Include mouse pointer", 13, MUTE)
s.btn(400, 305, 220, 40, "Take a New Screenshot", True)
s.rect(160, 210, 480, 80, "#fff"); s.text(400, 255, "Saved in Pictures ▸ Screenshots", 13, MUTE, "normal", "middle")
s.call(1, 150, 120); s.call(2, 395, 325); s.call(3, 650, 250)
s.save("spectacle", "Spectacle screenshot tool")

# 14 discover
s = S(); s.rect(0, 0, W, H, "#cfd8e0", "none", 0); s.window(60, 25, 680, 400, "Discover")
s.rect(61, 54, 150, 370, "#e6e8ea", "none", 0)
for i, n in enumerate(["Home", "Search", "Installed", "Updates"]): s.text(78, 90 + i * 34, n + ("  (3)" if n == "Updates" else ""), 14, DARK, "bold" if i == 3 else "normal")
s.text(235, 90, "Updates", 18, DARK, "bold")
for i, n in enumerate(["Fedora Linux system update", "Brave", "WordCraft"]):
    s.rect(235, 105 + i * 50, 480, 42, "#fff"); s.text(250, 131 + i * 50, n, 14)
s.btn(560, 275, 155, 34, "Update All", True)
s.rect(235, 330, 480, 60, "#fffbe6", "#f5c211", 6); s.text(250, 356, "Restart to finish updating.", 14, DARK, "bold"); s.btn(560, 345, 140, 30, "Restart Now")
s.call(1, 200, 160); s.call(2, 700, 275 + 0); s.call(3, 725, 330)
s.save("discover", "Discover software center with updates")

# 15 leave menu
s = desktop(); s.rect(8, 250, 230, 150, WIN, "#8e959a", 8)
for i, n in enumerate(["🔒  Lock", "🚪  Log Out", "💤  Sleep", "🔄  Restart", "⏻  Shut Down"]): s.text(26, 276 + i * 27, n, 14, DARK, "bold" if i >= 3 else "normal")
s.call(1, 56, H - 20); s.call(2, 250, 357); s.call(3, 250, 384)
s.save("leave-menu", "Shut down, restart, sleep and lock options")

# 16 libreoffice writer
def ribbon_app(name, title, tabs, body, accent):
    s = S(); s.rect(0, 0, W, H, "#cfd8e0", "none", 0); s.window(40, 20, 720, 410, title)
    s.rect(41, 48, 718, 28, accent, "none", 0)
    for i, t in enumerate(tabs): s.text(60 + i * 90, 67, t, 13, "#fff", "bold" if i == 0 else "normal")
    s.rect(41, 76, 718, 52, "#f4f5f6", LINE, 0)
    for i, t in enumerate(["Save", "Undo", "Bold", "Italic", "Print"]): s.rect(55 + i * 70, 86, 58, 30, "#e3e5e7", "#8e959a", 4); s.text(84 + i * 70, 106, t, 12, DARK, "normal", "middle")
    body(s); return s
s = ribbon_app("lo", "Letter.odt — LibreOffice Writer", ["File", "Edit", "View", "Insert", "Format"], lambda s: (s.rect(150, 140, 500, 280, "#fff", LINE), s.text(180, 180, "Dear Sam,", 16), s.text(180, 210, "Thank you for your help…", 14, MUTE)), "#2b6ca3")
s.call(1, 84, 100); s.call(2, 224, 100); s.call(3, 364, 100); s.call(4, 118, 60)
s.save("libreoffice", "LibreOffice Writer window")
# wordcraft
s = ribbon_app("wc", "Letter.docx — WordCraft", ["Home", "Insert", "Layout", "References", "Review", "View"], lambda s: (s.rect(150, 140, 500, 280, "#fff", LINE), s.text(180, 180, "Dear Sam,", 16), s.text(180, 210, "Thank you for your help…", 14, MUTE)), "#2f6fbd")
s.call(1, 84, 100); s.call(2, 126, 60); s.call(3, 364, 100)
s.save("wordcraft", "WordCraft word processor")
# gridcraft
def grid(s):
    s.rect(60, 135, 680, 24, "#fff"); s.text(70, 152, "fx   =SUM(B2:B4)", 13, DARK)
    for r in range(6):
        for c in range(6): s.rect(60 + c * 113, 162 + r * 38, 113, 38, "#fff" if r else "#e6e8ea", LINE, 0)
    for r, v in enumerate(["Rent", "Food", "Fuel", "Total"]): s.text(70, 207 + r * 38, v, 13)
    for r, v in enumerate(["900", "350", "120", "1370"]): s.text(185, 207 + r * 38, v, 13, DARK, "bold" if r == 3 else "normal")
s = ribbon_app("gc", "Budget.xlsx — GridCraft", ["Home", "Insert", "Formulas", "Data", "View"], grid, "#217346")
s.call(1, 730, 147); s.call(2, 240, 321); s.call(3, 84, 100)
s.save("gridcraft", "GridCraft spreadsheet")
# pdfcraft
def pdfb(s):
    for i in range(4): s.rect(70 + i * 160, 150, 130, 175, "#fff", LINE); s.text(135 + i * 160, 245, f"Page {i+1}", 14, MUTE, "normal", "middle")
    s.btn(70, 345, 130, 30, "Rotate"); s.btn(210, 345, 130, 30, "Delete"); s.btn(350, 345, 130, 30, "Combine…"); s.btn(490, 345, 130, 30, "Split…")
s = ribbon_app("pc", "Report.pdf — PDFCraft", ["Read", "Organize", "Secure"], pdfb, "#c0392b")
s.call(1, 84, 100); s.call(2, 135, 150); s.call(3, 415, 345)
s.save("pdfcraft", "PDFCraft PDF workbench")

# 19 brave install pwa
s = S(); s.rect(0, 0, W, H, "#cfd8e0", "none", 0); s.window(60, 25, 680, 400, "Gemini — Brave")
s.rect(70, 58, 660, 30, "#fff"); s.text(100, 78, "gemini.google.com", 13); s.text(712, 80, "≡", 20, DARK, "middle")
s.rect(480, 95, 250, 190, WIN, "#8e959a", 6)
for i, n in enumerate(["New tab", "History", "Downloads", "Save and share  ▸", "Settings"]): s.text(494, 122 + i * 30, n, 14, DARK, "bold" if i == 3 else "normal")
s.rect(300, 205, 175, 56, "#fffbe6", "#f5c211", 6); s.text(312, 230, "Install page as app…", 13, DARK, "bold"); s.text(312, 249, "(then click Install)", 12, MUTE)
s.call(1, 712, 62); s.call(2, 470, 212); s.call(3, 290, 233)
s.save("brave-install-app", "Installing a website as an app in Brave")

# 20 display
s = S(); s.rect(0, 0, W, H, "#cfd8e0", "none", 0); s.window(60, 25, 680, 400, "Display & Monitor — System Settings")
s.rect(61, 54, 190, 370, "#e6e8ea", "none", 0)
for i, n in enumerate(["Search…", "Wi-Fi & Networking", "Printers", "Sound", "Display & Monitor"]): s.text(78, 90 + i * 34, n, 14, DARK, "bold" if i == 4 else "normal")
s.text(275, 90, "Scale", 15, DARK, "bold"); s.rect(275, 100, 440, 12, "#ddd", "none", 6); s.rect(275, 100, 220, 12, ACC, "none", 6); s.circle(495, 106, 10, "#fff", ACC); s.text(715, 130, "125%", 13, DARK, "normal", "end")
s.text(275, 190, "Brightness", 15, DARK, "bold"); s.rect(275, 200, 440, 12, "#ddd", "none", 6); s.rect(275, 200, 320, 12, "#f5c211", "none", 6)
s.text(275, 270, "Night Light (warmer colors in the evening)", 14); s.rect(680, 252, 36, 24, ACC, ACC, 12)
s.call(1, 740 - 24, 106 + 0 - 40 + 40); s.call(2, 250, 205 + 0); s.call(3, 730, 262)
s.save("display-settings", "Display settings: size, brightness, night light")

# 21 meet in-call controls
s = S(); s.rect(0, 0, W, H, "#202124", "none", 0)
s.rect(40, 30, 720, 330, "#3c4043", "#5f6368", 10); s.text(400, 200, "Other person’s video", 16, "#9aa0a6", "normal", "middle")
s.rect(600, 255, 150, 95, "#202124", "#9aa0a6", 6); s.text(675, 308, "You", 13, "#9aa0a6", "normal", "middle")
for i, (lab, col) in enumerate([("🎤", "#3c4043"), ("📷", "#3c4043"), ("🖥", "#3c4043"), ("📞", "#ea4335")]):
    s.circle(280 + i * 80, 400, 24, col); s.text(280 + i * 80, 408, lab, 18, "#fff", "normal", "middle")
s.call(1, 280, 360); s.call(2, 360, 360); s.call(3, 440, 360); s.call(4, 520, 360)
s.save("meet-controls", "Buttons during a Google Meet call")

# 22 touchpad gestures
s = S(); s.rect(0, 0, W, H, "#e9edf0", "none", 0)
def pad(x, y, title):
    s.rect(x, y, 230, 150, "#fafafa", "#8e959a", 14, 2); s.text(x + 115, y + 176, title, 13, DARK, "bold", "middle")
def finger(x, y): s.circle(x, y, 13, "#f4b58a", "#c9855a")
def arrow(x1, y1, x2, y2): s.line(x1, y1, x2, y2, ACC, 4); s.circle(x2, y2, 5, ACC)
cells = [(40, 30, "Move: slide one finger"), (285, 30, "Click: press down or tap"), (530, 30, "Scroll: slide two fingers"),
         (40, 240, "Right-click: tap with two fingers"), (285, 240, "Zoom: pinch two fingers"), (530, 240, "Drag: tap, tap again and hold, slide")]
for x, y, t in cells: pad(x, y, t)
finger(150, 110); arrow(150, 110, 200, 80)
finger(400, 105); s.circle(400, 105, 26, "none", ACC); s.circle(400, 105, 38, "none", ACC)
finger(610, 90); finger(650, 90); arrow(630, 100, 630, 150)
finger(110 + 0 + 0, 320); finger(150, 320); s.rect(190, 300, 28, 28, "#ffe9b0", "#f5c211", 6); s.text(204, 320, "▤", 14, DARK, "middle")
finger(355, 310); finger(395, 345); arrow(355, 310, 330, 285); arrow(395, 345, 420, 370)
finger(600, 320); arrow(600, 320, 660, 350); s.text(655, 300, "hold", 12, MUTE)
for i, (x, y) in enumerate([(52, 42), (297, 42), (542, 42), (52, 252), (297, 252), (542, 252)]): s.call(i + 1, x, y)
s.save("touchpad-gestures", "Touchpad gestures")

# 23 touchpad settings
s = S(); s.rect(0, 0, W, H, "#cfd8e0", "none", 0); s.window(60, 25, 680, 400, "Touchpad — System Settings")
s.rect(61, 54, 190, 370, "#e6e8ea", "none", 0)
for i, n in enumerate(["Search…", "Mouse & Touchpad", "Keyboard", "Touchpad", "Screen Edges", "Display"]): s.text(78, 90 + i * 34, n, 14, DARK, "bold" if i == 3 else "normal")
s.text(275, 90, "Touchpad", 18, DARK, "bold")
for i, (n, on) in enumerate([("Tap to click", True), ("Tap-and-drag", True), ("Right-click with two-finger tap", True), ("Natural scrolling (like a phone)", False), ("Disable while typing", True)]):
    yy = 115 + i * 42; s.rect(275, yy, 440, 34, "#fff"); s.text(290, yy + 22, n, 14)
    s.rect(670, yy + 5, 36, 24, ACC if on else "#bdc3c7", "none", 12); s.circle(694 if on else 682, yy + 17, 9, "#fff")
s.text(275, 350, "Pointer speed", 14); s.rect(275, 360, 300, 10, "#ddd", "none", 5); s.rect(275, 360, 170, 10, ACC, "none", 5); s.circle(445, 365, 9, "#fff", ACC)
s.call(1, 240, 187); s.call(2, 655, 132); s.call(3, 655, 216); s.call(4, 600, 365)
s.save("touchpad-settings", "Touchpad settings page")

# 24 switch networks
s = desktop(); tray_popup(s, 470, 130, 310, 260, "Wi-Fi networks")
for i, (n, st) in enumerate([("Black Pearl", "Connected"), ("FishHeadCove", "Printer network"), ("Neighbor_Net", "Secured")]):
    yy = 165 + i * 56; s.rect(480, yy, 290, 46, "#d6ebf7" if i == 0 else ("#fff3d1" if i == 1 else "#f4f5f6"), ACC if i == 0 else ("#f5c211" if i == 1 else LINE), 6, 2 if i == 1 else 1)
    s.text(496, yy + 29, n, 15, DARK, "bold" if i < 2 else "normal"); s.text(760, yy + 29, st, 12, MUTE, "normal", "end")
s.btn(680, 340, 90, 32, "Connect", True)
s.call(1, W - 100, 400); s.call(2, 462, 249); s.call(3, 692, 340)
s.save("switch-network", "Switching from Black Pearl to FishHeadCove")

# tray overview + individual icon files
kinds = [("wifi","Wi-Fi"),("volume","Sound"),("battery","Battery"),("brightness","Brightness"),("bluetooth","Bluetooth"),("bell","Notifications"),("more","More icons"),("clock","Clock")]
s = S(); s.rect(0, 0, W, H, "#eef2f5", "none", 0)
s.text(400, 40, "The little icons at the bottom-right of the screen", 20, DARK, "bold", "middle")
for i, (kd, nm) in enumerate(kinds):
    x = 25 + (i % 4) * 190; y = 70 + (i // 4) * 185
    s.rect(x, y, 175, 165, "#fff", "#b9c3cb", 12, 2)
    s.add(glyph(kd, x + 88, y + 70, 2.6 if kd != "clock" else 2.2)); s.text(x + 88, y + 140, nm, 16, DARK, "bold", "middle"); s.call(i + 1, x + 18, y + 18)
s.save("tray-overview", "The most common tray icons")
for kd in ["wifi","volume","battery","brightness","bluetooth","bell","clipboard","keyboard","usb","printer","updates","more","clock"]:
    t = S(); t.rect(0, 0, 64, 64, "#eff0f1", "#a0a5a9", 12, 2); t.add(glyph(kd, 32, 32, 1.45 if kd != "clock" else 1.2))
    svg = ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64" font-family="Noto Sans, Segoe UI, Arial, sans-serif" role="img" aria-label="%s icon"><title>%s icon</title>%s</svg>' % (kd, kd, "".join(t.p)))
    open(os.path.join(OUT, "tray-" + kd + ".svg"), "w").write(svg)
print("images written to", os.path.abspath(OUT), len(os.listdir(OUT)))
