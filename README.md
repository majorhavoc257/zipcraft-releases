<p align="center">
  <img src="docs/icon.png" width="96" alt="ZipCraft icon">
</p>

<h1 align="center">ZipCraft</h1>

<p align="center">
  A simple, colorful archive manager for Windows and Mac.<br>
  Open almost any archive, make ZIP, 7z and ISO files, mount archives as drives, and extract straight from the right-click menu.
</p>

<p align="center">
  <a href="../../releases/latest"><b>Download the latest version</b></a>
  ·
  Windows 10 and 11 (64-bit)
  ·
  macOS 12 or newer (Apple Silicon and Intel)
  ·
  Free
</p>

<p align="center">
  <img src="docs/screenshot-browse.png" width="820" alt="ZipCraft browsing a ZIP file with a picture preview">
</p>

## Features

**Open and extract**
- Opens ZIP, 7z, RAR (including RAR5), TAR, GZ, BZ2, XZ, ZST, CAB, ISO, WIM, VHD, split `.001` files and 30+ other formats.
- Browse inside an archive like a normal folder, and open archives inside archives.
- Multi-part sets (`.part1.rar`, `.z01`, `.001`) show as one item with the total size, warn you when a part is missing, and open from any part. Plain split files can be joined back into one.
- Extract everything or just what you picked, or drag files straight out of an archive into Explorer, Finder or the desktop.
- Preview pictures, text, code, PDFs, audio and video without extracting anything. Press **Space** for a big Quick Look, and peek inside archives (even archives inside archives) just by selecting them.
- Encrypted vaults: a password-locked archive (AES-256, file names hidden) that opens as its own drive while unlocked and locks itself when you close ZipCraft.

**Create and edit**
- Make ZIP, 7z, TAR, TAR.GZ, TAR.BZ2, TAR.XZ, GZ, BZ2, XZ, WIM and ISO files.
- AES-256 passwords for ZIP and 7z, with the option to hide file names in 7z.
- Split archives into parts, or make self-extracting `.exe` archives.
- Add, rename and delete files inside ZIP, 7z, TAR and WIM archives.
- Edit a file straight from an archive: save it in your editor and ZipCraft puts it back by itself.

**Drives and disk images**
- Mount any archive as a drive letter, work in it like a USB stick, and save your changes back when you eject.
- Mount ISO, VHD and VHDX disk images with Windows' own drive support, or DMG, ISO and IMG images with macOS's.
- Create ISO images from your files and folders (and DMG images on a Mac).

**Tools**
- Convert between formats, such as RAR to 7z or ZIP to 7z, one file or many.
- Test archives for errors and repair damaged ZIP files.
- Find files by name across a whole folder, including inside every archive in it.
- Batch jobs: extract, test, convert or repair lots of archives at once.
- Checksums: CRC32, MD5, SHA-1, SHA-256, SHA-512 and BLAKE2, with a "compare with" box.

**Fits into Windows and macOS**
- Windows: Extract here, Extract to its own folder and a ZipCraft menu right on the first Windows 11 right-click menu, with no "Show more options" needed. "Compress with ZipCraft" on any file or folder.
- Mac: ZipCraft Quick Actions in Finder's right-click menu to extract, open, mount and compress. The usual ⌘ shortcuts, and the Trash.
- Opens archives when you double-click them.
- Taskbar progress, a jump list of recent archives, and a notification when a long job finishes while you're in another app.
- Keeps up to date: ZipCraft checks for new versions by itself and installs them quietly when you click Restart now. See what changed under the **?** button → **What's new**.

**Made to feel good**
- A start screen you can drop anything on: archives open or extract, everything else gets packed.
- Light, Sepia, Dark, Slate and OLED black themes, your choice of accent colour, compact or comfortable spacing, and see-through Mica or Acrylic windows on Windows 11 (translucent on Mac).
- Grid view with picture thumbnails, even inside archives. Photo folders switch to it by themselves.
- Smooth, subtle animations that follow your system's reduce-motion setting, or can be turned off.
- Works with screen readers and the keyboard alone, with a high contrast mode and adjustable text size. Press **?** for every shortcut.
- Optional error reports that you read before sending, with your file names and user name taken out. Off unless you turn it on.

<p align="center">
  <img src="docs/screenshot-menu.png" width="820" alt="ZipCraft's menu for an archive, with extract, convert and mount options">
</p>

## Install on Windows

1. Open the [latest release](../../releases/latest) and download `ZipCraft-Setup-<version>.exe`.
2. Run it and follow the steps.
3. Windows asks once for permission to add ZipCraft to the Windows 11 right-click menu. Choose **Yes**.

Windows may show a blue "Windows protected your PC" box, because the installer isn't signed with a paid certificate yet. Click **More info**, then **Run anyway**.

After that, ZipCraft updates itself. You never need to come back here unless you want an older version.

## Install on Mac

1. Open the [latest release](../../releases/latest) and download `ZipCraft-<version>-mac.dmg`. One download works on both Apple Silicon and Intel Macs.
2. Open it and drag **ZipCraft** into **Applications**.
3. The first time you open ZipCraft, macOS says it can't check the app for malicious software, because it isn't signed with a paid Apple developer certificate yet. Click **Done**, open **System Settings → Privacy & Security**, scroll down and click **Open Anyway** next to ZipCraft. You only do this once.

The Finder Quick Actions appear under **Quick Actions** when you right-click a file. When a new version is out, ZipCraft tells you and the **Download** button brings you back here for the new DMG.

## Good to know

- RAR files can be opened and extracted, but not created. Making RAR files needs WinRAR's own licensed compressor.
- Mounting regular archives (ZIP, 7z, RAR and so on) unpacks them to a temporary folder first, so very large archives take a moment to mount.
- If the Windows right-click entries ever go missing, open **Settings → Integration** and click **Fix menu entries**. On a Mac, turn the Quick Actions off and on again there.

## Credits

Archive work is done by the [7-Zip](https://www.7-zip.org) engine by Igor Pavlov, bundled with the app under the GNU LGPL with the unRAR restriction. Its license is included in the installed app.

This repository holds ZipCraft's installers and release notes. The source code is kept private.

ZipCraft was called Unzipper up to version 1.3. Installed copies of Unzipper update to ZipCraft by themselves and keep their settings.
